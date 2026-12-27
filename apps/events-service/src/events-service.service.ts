import { CreateEventDto, UpdateEventDto } from '@app/common';
import { DatabaseService, events } from '@app/database';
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
import { eq } from 'drizzle-orm';

@Injectable()
export class EventsServiceService implements OnModuleInit {
  constructor(
    @Inject(KAFKASERVICE) private readonly kafkaClint: ClientKafka,
    private readonly dbService: DatabaseService,
  ) {}

  async onModuleInit() {
    await this.kafkaClint.connect();
  }

  async createEvent(createEventDto: CreateEventDto, organizerId: string) {
    if (
      !createEventDto.title ||
      !createEventDto.date ||
      !createEventDto.location
    ) {
      throw new BadRequestException('title, date, and location are required');
    }
    const [event] = await this.dbService.db
      .insert(events)
      .values({
        // ...createEventDto,
        // title: createEventDto.title,
        // location: createEventDto.location,
        // date: new Date(createEventDto.date),
        // price: createEventDto.price || 0,
        // organizerId,
        title: createEventDto.title,
        location: createEventDto.location,
        date: new Date(createEventDto.date),
        price: createEventDto.price,
        organizerId,
        description: createEventDto.description ?? null,
        capacity: createEventDto.capacity ?? 100,
      })
      .returning();

    this.kafkaClint.emit(KAFKA_TOPICS.EVENT_CREATED, {
      eventId: event.id,
      organizerId: event.organizerId,
      title: event.title,
      timestamp: new Date().toISOString(),
    });

    return event;
  }

  async findAll() {
    return await this.dbService.db
      .select()
      .from(events)
      .where(eq(events.status, 'PUBLISHED'));
  }

  async findOne(id: string) {
    const [event] = await this.dbService.db
      .select()
      .from(events)
      .where(eq(events.id, id))
      .limit(1);

    if (!event) {
      throw new NotFoundException('Event Not found');
    }

    return event;
  }

  async update(
    id: string,
    updateEventDto: UpdateEventDto,
    userId: string,
    userRole: string,
  ) {
    const event = await this.findOne(id);
    if (event.organizerId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException('Your not autherized to update this event');
    }
    const updatedData: Record<string, unknown> = {
      ...updateEventDto,
    };
    if (updateEventDto.date) {
      updatedData.date = new Date(updateEventDto.date);
    }
    updatedData.updatedAt = new Date();
    const [updated] = await this.dbService.db
      .update(events)
      .set(updatedData)
      .where(eq(events.id, id))
      .returning();

    this.kafkaClint.emit(KAFKA_TOPICS.EVENT_UPDATED, {
      eventId: updated.id,
      changes: Object.keys(updateEventDto),
      timestamp: new Date().toISOString(),
    });

    return updated;
  }

  async publich(id: string, userId: string, userRole: string) {
    const event = await this.findOne(id);

    if (event.organizerId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException('Your not autherized to publich this event');
    }

    const [publiched] = await this.dbService.db
      .update(events)
      .set({ status: 'PUBLISHED', updatedAt: new Date() })
      .where(eq(events.id, id))
      .returning();

    this.kafkaClint.emit(KAFKA_TOPICS.EVENT_PUBLISHED, {
      eventId: publiched.id,
      timestamp: new Date().toISOString(),
    });

    return publiched;
  }

  async cancel(id: string, userId: string, userRole: string) {
    const event = await this.findOne(id);
    if (event.organizerId !== userId && userRole !== 'ADMIN') {
      throw new ForbiddenException('Your not autherized to cancel this event');
    }
    const [canceled] = await this.dbService.db
      .update(events)
      .set({ status: 'CANCELED', updatedAt: new Date() })
      .where(eq(events.id, id))
      .returning();

    this.kafkaClint.emit(KAFKA_TOPICS.EVENT_CANCELLED, {
      eventId: canceled.id,
      organizerId: canceled.organizerId,
      timestanp: new Date().toISOString(),
    });

    return canceled;
  }

  async findMyEvent(organizerId: string) {
    return await this.dbService.db
      .select()
      .from(events)
      .where(eq(events.organizerId, organizerId));
  }
}
