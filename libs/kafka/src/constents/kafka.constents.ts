export const KAFKA_BROKER = process.env.KAFKA_BROKER ?? 'localhost:9093';
export const KAFKA_CLIENT_ID = 'eventflowapp';
export const KAFKA_CONSUMER_GROUP = 'eventflowapp-consumer';

export const KAFKA_TOPICS = {
  USER_REGISTERED: 'user.registered',
  USER_LOGIN: 'user.login',
  PASSWORD_RESET_REQUESTED: 'user.password-reset-Requested',
  // Event client
  EVENT_CREATED: 'event.created',
  EVENT_UPDATED: 'event.updated',
  EVENT_CANCELLED: 'event.cancelled',
  EVENT_PUBLISHED: 'event.publich',

  // Ticket events
  TICKET_PURCHASED: 'event.purchased',
  TICKET_CANCELLED: 'event.cancelled',
  TICKET_CHECKED_IN: 'event.checked-in',

  // payment events
  PAYMENT_CREATED: 'event.payment.created',
  PAYMENT_FAILED: 'event.payment.failed',
  PAYMENT_REFUNDED: 'event.payment.refunded',

  // notification events
  SEND_EMAIL: 'notification.sent.email',
  SEND_PUSH: 'notification.send.push',
} as const;

export type KafkaTopics = (typeof KAFKA_TOPICS)[keyof typeof KAFKA_TOPICS];
