import { PurcheseTicketDto } from '@app/common';
import { DatabaseService, events, tickets } from '@app/database';
import { KAFKA_TOPICS, KAFKASERVICE } from '@app/kafka';
import {
  BadRequestException,
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
  OnModuleInit,
} from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { randomBytes } from 'crypto';
import { and, eq, sql } from 'drizzle-orm';

@Injectable()
export class TicketsServiceService implements OnModuleInit {
  constructor(
    @Inject(KAFKASERVICE) private readonly kafkaClient: ClientKafka,
    private readonly dbService: DatabaseService,
  ) {}

  async onModuleInit() {
    await this.kafkaClient.connect();
  }

  private generateTicketCode(): string {
    return randomBytes(4).toString('hex').toUpperCase();
  }

  async purchase(purchaseDto: PurcheseTicketDto, userId: string) {
    const { eventId, quantity } = purchaseDto;

    const [event] = await this.dbService.db
      .select()
      .from(events)
      .where(eq(events.id, eventId))
      .limit(1);

    if (!event) {
      throw new NotFoundException('Event Not found');
    }

    if (event.status !== 'PUBLISHED') {
      throw new BadRequestException('Event is Not publiched');
    }

    const soldTicket = await this.dbService.db
      .select({ totle: sql<number>`COALESCE(SUM(${tickets.quantity}), 0)` })
      .from(tickets)
      .where(
        and(eq(tickets.eventId, eventId), eq(tickets.status, 'CONFIRMED')),
      );

    const currentSold = Number(soldTicket[0].totle || 0);
    const remaining = event.capacity - currentSold;

    if (quantity > remaining) {
      throw new BadRequestException(`Only ${remaining} tickets remaining`);
    }

    const totelPrice = event.price * quantity;
    const [ticket] = await this.dbService.db
      .insert(tickets)
      .values({
        eventId,
        userId,
        quantity,
        totlePrice: totelPrice,
        ticketCode: this.generateTicketCode(),
        status: 'CONFIRMED',
      })
      .returning();

    this.kafkaClient.emit(KAFKA_TOPICS.TICKET_PURCHASED, {
      ticketId: ticket.id,
      eventId: ticket.eventId,
      userId: ticket.userId,
      quantity: ticket.quantity,
      totelPrice: ticket.totlePrice,
      ticketCode: ticket.ticketCode,
      timpestamp: new Date().toISOString(),
    });

    return {
      message: 'Ticket Purchased Successfully',
      ticket: {
        id: ticket.id,
        ticketCode: ticket.ticketCode,
        eventTitle: event.title,
        quantity: ticket.quantity,
        totelPrice: ticket.totlePrice,
        status: ticket.status,
        PurchesedAt: ticket.purchasedAt,
      },
    };
  }

  async findMyTicket(userId: string) {
    const userTicket = await this.dbService.db
      .select({
        id: tickets.id,
        ticketCode: tickets.ticketCode,
        quantity: tickets.quantity,
        totelPrice: tickets.totlePrice,
        status: tickets.status,
        PurchesedAt: tickets.purchasedAt,
        checkedInAt: tickets.checkedInAt,
        eventId: events.id,
        eventTitle: events.title,
        eventDate: events.date,
        eventLocation: events.location,
      })
      .from(tickets)
      .innerJoin(events, eq(tickets.eventId, events.id))
      .where(eq(tickets.userId, userId));

    return userTicket;
  }

  async findOne(id: string, userId: string) {
    const [ticket] = await this.dbService.db
      .select({
        id: tickets.id,
        ticketCode: tickets.ticketCode,
        quantity: tickets.quantity,
        totelPrice: tickets.totlePrice,
        status: tickets.status,
        PurchesedAt: tickets.purchasedAt,
        checkedInAt: tickets.checkedInAt,
        eventId: events.id,
        eventTitle: events.title,
        eventDate: events.date,
        eventLocation: events.location,
      })
      .from(tickets)
      .innerJoin(events, eq(tickets.eventId, events.id))
      .where(and(eq(tickets.id, id), eq(tickets.userId, userId)))
      .limit(1);

    if (!ticket) {
      throw new NotFoundException('Ticket Not Found');
    }
    return ticket;
  }

  async cancel(id: string, userId: string) {
    const [ticket] = await this.dbService.db
      .select({
        id: tickets.id,
        status: tickets.status,
      })
      .from(tickets)
      .where(and(eq(tickets.id, id), eq(tickets.userId, userId)))
      .limit(1);

    if (!ticket) {
      throw new NotFoundException('ticket Not Found');
    }

    if (ticket.status === 'CANCELLED') {
      throw new BadRequestException('Ticked is Already Canceled');
    }
    if (ticket.status === 'CHECKED_IN') {
      throw new BadRequestException('Ticked is Already checked in');
    }

    const [Canceled] = await this.dbService.db
      .update(tickets)
      .set({ status: 'CANCELLED', updatedAt: new Date() })
      .where(eq(tickets.id, id))
      .returning();

    this.kafkaClient.emit(KAFKA_TOPICS.EVENT_UPDATED, {
      ticketId: Canceled.id,
      eventId: Canceled.eventId,
      userID: Canceled.userId,
      timastamp: new Date().toISOString(),
    });

    return {
      message: 'Ticked is Canceled Successfully',
      ticket,
    };
  }

  async checkIn(ticketCode: string, orgnaizerId: string) {
    const [ticket] = await this.dbService.db
      .select({
        id: tickets.id,
        status: tickets.status,
        eventId: tickets.eventId,
        quantity: tickets.quantity,
      })
      .from(tickets)
      .where(eq(tickets.ticketCode, ticketCode))
      .limit(1);

    if (!ticket) {
      throw new NotFoundException('Ticked Not Found');
    }

    const [event] = await this.dbService.db
      .select()
      .from(events)
      .where(eq(events.id, ticket.eventId))
      .limit(1);

    if (event.organizerId !== orgnaizerId) {
      throw new ForbiddenException(
        'You are not authorized to check this ticket',
      );
    }

    if (ticket.status === 'CHECKED_IN') {
      throw new BadRequestException('Ticked is Already Checked In');
    }

    if (ticket.status === 'CANCELLED') {
      throw new BadRequestException('Ticked is Already Canceled');
    }

    const [checkIn] = await this.dbService.db
      .update(tickets)
      .set({
        status: 'CHECKED_IN',
        checkedInAt: new Date(),
        updatedAt: new Date(),
      })
      .where(eq(tickets.id, ticket.id))
      .returning();

    this.kafkaClient.emit(KAFKA_TOPICS.TICKET_CHECKED_IN, {
      ticketId: checkIn.id,
      eventId: checkIn.eventId,
      ticketCode: checkIn.ticketCode,
      timestamp: new Date().toISOString(),
    });

    return {
      message: 'Ticked Checked in Successfully',
      ticket: {
        ticketId: checkIn.id,
        ticketCode: checkIn.ticketCode,
        status: checkIn.status,
        quantity: checkIn.quantity,
        checkedInAt: checkIn.checkedInAt,
      },
    };
  }

  async FindEventTicked(eventId: string, organizerId: string) {
    const [event] = await this.dbService.db
      .select({
        eventId: events.id,
        organizerId: events.organizerId,
      })
      .from(events)
      .where(and(eq(events.id, eventId), eq(events.organizerId, organizerId)))
      .limit(1);

    if (!event) {
      throw new NotFoundException('Event Not Found');
    }

    if (event.organizerId !== organizerId) {
      throw new ForbiddenException(
        'You are not authorized to check this ticket',
      );
    }

    return this.dbService.db
      .select()
      .from(events)
      .where(eq(tickets.eventId, eventId));
  }
}
