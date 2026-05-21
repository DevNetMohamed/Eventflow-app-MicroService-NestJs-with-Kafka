import { NestFactory } from '@nestjs/core';
import { NotificationsServiceModule } from './notifications-service.module';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { KAFKA_BROKER, KAFKA_CLIENT_ID } from '@app/kafka';
import { SERVICES_PORTS } from '@app/common';

async function bootstrap() {
  const app = await NestFactory.create(NotificationsServiceModule);

  // Connect Kafka microservices for consuming events
  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.KAFKA,
    options: {
      client: {
        clintId: `${KAFKA_CLIENT_ID}-notifications`,
        brokers: [KAFKA_BROKER],
      },
      consumer: {
        groupId: `notifications-consumer-group`,
      },
    },
  });

  // Start MoicroService (Kafka Consumer)
  await app.startAllMicroservices();
  await app.listen(SERVICES_PORTS.NOTIFICATIONS_SERVICE);
  console.log(
    `notifications Service is Running on port ${SERVICES_PORTS.NOTIFICATIONS_SERVICE}`,
  );
  console.log('Kafka consumer started');
}
bootstrap();
