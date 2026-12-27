import {
  CreateEventDto,
  EventResponce,
  SERVICES_PORTS,
  UpdateEventDto,
} from '@app/common';
import { HttpService } from '@nestjs/axios';
import { HttpException, Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class EventService {
  private readonly eventServiceUrl = `http://localhost:${SERVICES_PORTS.EVENTS_SERVICE}`;
  constructor(private readonly httpService: HttpService) {}

  async create(
    data: CreateEventDto,
    userId: string,
    userRole: string,
  ): Promise<EventResponce> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<EventResponce>(this.eventServiceUrl, data, {
          headers: { 'x-user-id': userId, 'x-userRole': userRole },
        }),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async findAll(): Promise<EventResponce[]> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<EventResponce[]>(this.eventServiceUrl),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async findMyEvent(userId: string): Promise<EventResponce[]> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<EventResponce[]>(
          `${this.eventServiceUrl}/my-event`,
          {
            headers: { 'x-user-id': userId },
          },
        ),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async findOne(id: string): Promise<EventResponce[]> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<EventResponce[]>(`${this.eventServiceUrl}/${id}`),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async update(
    id: string,
    data: UpdateEventDto,
    userId: string,
    userRole: string,
  ): Promise<EventResponce> {
    try {
      const response = await firstValueFrom(
        this.httpService.put<EventResponce>(
          `${this.eventServiceUrl}/${id}`,
          data,
          {
            headers: { 'x-user-id': userId, 'x-user-role': userRole },
          },
        ),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async publich(
    id: string,
    userId: string,
    userRole: string,
  ): Promise<EventResponce> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<EventResponce>(
          `${this.eventServiceUrl}/${id}/publich`,
          {},
          {
            headers: { 'x-user-id': userId, 'x-user-role': userRole },
          },
        ),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async cancel(
    id: string,
    userId: string,
    userRole: string,
  ): Promise<EventResponce> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<EventResponce>(
          `${this.eventServiceUrl}/${id}/cancel`,
          {},
          {
            headers: { 'x-user-id': userId, 'x-user-role': userRole },
          },
        ),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  private handleError(error: any): never {
    if (error.response) {
      throw new HttpException(error.response.data, error.response.status);
    }
    throw new HttpException('Something want wrong', 503);
  }
}
