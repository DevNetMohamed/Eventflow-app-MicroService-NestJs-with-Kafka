import { Injectable, HttpException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AuthResponce, SERVICES_PORTS, UserProfileResponce } from '@app/common';

@Injectable()
export class AuthService {
  private readonly authServiceUrl = `http://localhost:${SERVICES_PORTS.AUTH_SERVICE}`;
  constructor(private readonly httpService: HttpService) {}

  async register(data: {
    email: string;
    password: string;
    name: string;
  }): Promise<UserProfileResponce> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<UserProfileResponce>(
          `${this.authServiceUrl}/register`,
          data,
        ),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async login(data: {
    email: string;
    password: string;
  }): Promise<AuthResponce> {
    try {
      const response = await firstValueFrom(
        this.httpService.post<AuthResponce>(
          `${this.authServiceUrl}/login`,
          data,
        ),
      );
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async getProfile(token: string): Promise<UserProfileResponce> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<UserProfileResponce>(
          `${this.authServiceUrl}/profile`,
          {
            headers: {
              Authorization: token,
            },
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
