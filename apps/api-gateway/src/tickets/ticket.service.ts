import {
  CheckInTicketDto,
  PurcheseTicketDto,
  SERVICES_PORTS,
} from '@app/common';
import { HttpService } from '@nestjs/axios';
import { HttpException, Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class TicketService {
  private readonly ticketServiceUrl = `http://localhost:${SERVICES_PORTS.TICKETS_SERVICE}`;

  constructor(private readonly httpService: HttpService) {}

  async purchase(data: PurcheseTicketDto, userId: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(`${this.ticketServiceUrl}/purchase`, data, {
          headers: { 'x-user-id': userId },
        }),
      );
      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  async findMyTicket(userId: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.ticketServiceUrl}/my-ticket`, {
          headers: { 'x-user-id': userId },
        }),
      );

      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  async findOne(id: string, userId: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.ticketServiceUrl}/${id}`, {
          headers: { 'x-user-id': userId },
        }),
      );
      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  async cancel(id: string, userId: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${this.ticketServiceUrl}/${id}/cancel`,
          {},
          {
            headers: { 'x-user-id': userId },
          },
        ),
      );
      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  async chackIn(data: CheckInTicketDto, ororganizerId: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(`${this.ticketServiceUrl}/check-in`, data, {
          headers: { 'x-user-id': ororganizerId },
        }),
      );

      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  async findEventTicket(eventId: string, ororganizerId: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.ticketServiceUrl}/event/${eventId}`, {
          headers: { 'x-user-id': ororganizerId },
        }),
      );

      return response.data;
    } catch (error) {
      return this.handleError(error);
    }
  }

  private handleError(error: any): never {
    if (error.response) {
      throw new HttpException(error.response.data, error.response.status);
    }
    throw new HttpException('Something want wrong', 503);
  }
}
