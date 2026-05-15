export const SERVICES = {
  API_GETAWAY: 'api-gateway',
  AUTH_SERVICE: 'auth_service',
  USERS_SERVICE: 'users_service',
  EVENTS_SERVICE: 'events_service',
  TICKETS_SERVICE: 'tickets_service',
  PAYMENTS_SERVICE: 'payments_service',
  NOTIFICATIONS_SERVICE: 'notifications_service',
};

export const SERVICES_PORTS = {
  API_GETAWAY: 2023,
  AUTH_SERVICE: 2025,
  USERS_SERVICE: 2026,
  EVENTS_SERVICE: 2028,
  TICKETS_SERVICE: 8004,
  PAYMENTS_SERVICE: 9005,
  NOTIFICATIONS_SERVICE: 1006,
} as const;
