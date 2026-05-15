import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SERVICES_PORTS } from '@app/common';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

  await app.listen(SERVICES_PORTS.API_GETAWAY);
  console.log(`api gateway is running in port ${SERVICES_PORTS.API_GETAWAY}`);
  
}
bootstrap();
