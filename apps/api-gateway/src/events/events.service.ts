import { SERVICES_PORTS } from '@app/common';
import { HttpService } from '@nestjs/axios';
import { HttpException, Injectable } from '@nestjs/common';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class EventService {
  private readonly eventServiceUrl = `http://localhost:${SERVICES_PORTS.EVENTS_SERVICE}`;

  constructor(private readonly httpService: HttpService) {}
  async create(data: object, userId: string, userRole: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(this.eventServiceUrl, data, {
          headers: { 'x-user-id': userId, 'x-userRole': userRole },
        }),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async findAll() {
    try {
      const response = await firstValueFrom(
        this.httpService.get(this.eventServiceUrl),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async findMyEvent(userId: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.eventServiceUrl}/my-event`, {
          headers: { 'x-user-id': userId },
        }),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async findOne(id: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.eventServiceUrl}/${id}`),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async update(id: string, data: object, userId: string, userRole: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.put(`${this.eventServiceUrl}/${id}`, data, {
          headers: { 'x-user-id': userId, 'x-user-role': userRole },
        }),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async publich(id: string, userId: string, userRole: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(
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

  async cancel(id: string, userId: string, userRole: string) {
    try {
      const response = await firstValueFrom(
        this.httpService.post(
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
