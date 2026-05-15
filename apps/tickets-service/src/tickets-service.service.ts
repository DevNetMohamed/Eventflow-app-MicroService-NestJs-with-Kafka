import { PurcheseTicketDto } from '@app/common';
import { DatabaseService, events, tickets } from '@app/database';
import { KAFKA_TOPICS, KAFKASERVICE } from '@app/kafka';
import { BadRequestException, Inject, Injectable, NotFoundException, OnModuleInit } from '@nestjs/common';
import { ClientKafka } from '@nestjs/microservices';
import { randomBytes } from 'crypto';
import { and, eq, sql } from 'drizzle-orm';

@Injectable()
export class TicketsServiceService implements OnModuleInit {
  constructor(
    @Inject(KAFKASERVICE) private readonly kafkaClient: ClientKafka,
    private readonly dbService: DatabaseService
  ){}

  async onModuleInit() {
    await this.kafkaClient.connect();
  }

  private generateTicketCode():string{
    return randomBytes(4).toString('hex').toUpperCase()
  }

  async purchase(purchaseDto: PurcheseTicketDto, userId: string) {
    const {eventId, quantity} = purchaseDto;

    const [event] = await this.dbService.db
    .select()
    .from(events)
    .where(eq(events.id, eventId))
    .limit(1);

    if(!event){
      throw new NotFoundException('Event Not found');
    }

    if(event.status !== 'PUBLISHED'){
      throw new BadRequestException('Event is Not publiched');
    }

    const soldTicket = await this.dbService.db
    .select({totle: sql<number>`COALESCE(SUM(${tickets.quantity}), 0)`})
    .from(tickets)
    .where(
      and(eq(tickets.eventId, eventId), eq(tickets.status, 'CONFIRMED'))
    );

    const currentSold = Number(soldTicket[0].totle || 0);
    const remaining = event.capacity - currentSold;

    if(quantity > remaining){
      throw new BadRequestException(`Only ${remaining} tickets remaining`)
    }

    const totelPrice = event.price * quantity;
    const [ticket] = await this.dbService.db
    .insert(tickets).values({
      eventId,
      userId,
      quantity,
      totelPrice,
      ticketCode: this.generateTicketCode,
      status: 'CONFIRMED'
    })
    .returning();

    this.kafkaClient.emit(KAFKA_TOPICS.TICKET_PURCHASED, {
      ticketId: tickets.id,
      eventId: tickets.eventId,
      userId: tickets.userId,
      quantity: tickets.quantity,
      totelPrice: tickets.totlePrice,
      ticketCode: tickets.ticketCode, 
      timpestamp: new Date().toISOString()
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
        PurchesedAt: ticket.purchasedAt
      }
    };
  }
}
