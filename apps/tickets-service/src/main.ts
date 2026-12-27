import { NestFactory } from '@nestjs/core';
import { TicketsServiceModule } from './tickets-service.module';
import { SERVICES_PORTS } from '@app/common';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(TicketsServiceModule);
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );
  await app.listen(SERVICES_PORTS.TICKETS_SERVICE);
  console.log(
    `ticket service is running on port ${SERVICES_PORTS.TICKETS_SERVICE}`,
  );
}
bootstrap();
