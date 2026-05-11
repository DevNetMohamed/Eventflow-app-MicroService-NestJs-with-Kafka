import { Injectable } from '@nestjs/common';
import { SERVICES_PORTS } from '@app/common';

@Injectable()
export class AppService {
  getHello(): string {
    return `api gateway is running on port ${SERVICES_PORTS.API_GETAWAY}`;
  }
}
