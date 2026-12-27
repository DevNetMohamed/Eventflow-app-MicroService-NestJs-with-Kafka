
# 🎟️ Eventflow App — Microservices with NestJS & Kafka

Event ticketing backend built as NestJS microservices with Kafka and PostgreSQL.

[![Architecture diagram](https://gitdiagram.com/diagram-badge.svg)](https://gitdiagram.com/devnetmohamed/eventflow-app-microservice-nestjs-with-kafka?utm_source=readme&utm_medium=badge)

## Overview

EventFlow lets users register, create and browse events, and buy tickets. Organizers can publish events and check tickets in. Clients talk to an API gateway over HTTP, the gateway calls the internal services over HTTP, and services publish domain events to Kafka. The notifications service consumes them and sends email.

**Status:** work in progress. See [Known limitations](#known-limitations) before running the full flow.

## Architecture

![EventFlow architecture diagram](docs/eventflow-architecture.png)

```
  Client
    |
    v
  API Gateway (:2023)
    |-- HTTP --> Auth Service (:2025) ------.
    |-- HTTP --> Events Service (:2028) ----+--> PostgreSQL
    '-- HTTP --> Tickets Service (:8004) ---'
  
  Auth / Events / Tickets --> Kafka --> Notifications Service (:1006) --> MailHog
```

| Service | Port | Responsibility |
|---|---|---|
| api-gateway | 2023 | Public HTTP entry point, JWT guard |
| auth-service | 2025 | Registration, login, profile |
| events-service | 2028 | Create, update, publish and list events |
| tickets-service | 8004 | Purchase, cancel and check in tickets |
| notifications-service | 1006 | Email on Kafka events |

## Tech stack

- NestJS 11 monorepo in TypeScript
- Apache Kafka through KafkaJS
- PostgreSQL 16 with Drizzle ORM
- JWT authentication with Passport
- Nodemailer with MailHog for local email
- Docker Compose, pnpm and Jest

## Project structure

```
apps/
  api-gateway/
  auth-service/
  events-service/
  tickets-service/
  notifications-service/
libs/
  common/      DTOs, interfaces, constants
  database/    Drizzle connection and schema
  kafka/       Kafka module and topic names
drizzle/       SQL migrations
```

## Getting started

You need Node.js 20, pnpm and Docker with Compose.

```bash
git clone https://github.com/DevNetMohamed/Eventflow-app-MicroService-NestJs-with-Kafka.git
cd Eventflow-app-MicroService-NestJs-with-Kafka
pnpm install

# infrastructure only
docker compose up -d zookeeper kafka kafka-ui postgres mailhog
```

Set these variables in every terminal that runs a service, then apply the migrations:

```bash
export DATABASE_URL=postgres://eventflowapp:eventflow_password@localhost:5433/eventflowapp
export KAFKA_BROKER=localhost:9093
export JWT_SECRET=change-me
export JWT_SERCET=change-me   # auth-service signs with this spelling

pnpm drizzle-kit migrate
```

Start each service in its own terminal:

```bash
pnpm start:dev api-gateway
pnpm start:dev auth-service
pnpm start:dev events-service
pnpm start:dev tickets-service
pnpm start:dev notifications-service
```

| Tool | URL |
|---|---|
| API Gateway | http://localhost:2023 |
| Kafka UI | http://localhost:8080 |
| MailHog | http://localhost:8025 |

## Environment variables

| Variable | Purpose | Default in code |
|---|---|---|
| `DATABASE_URL` | PostgreSQL connection | host `postgres`, port 5433 |
| `KAFKA_BROKER` | Kafka address | `localhost:9093` |
| `JWT_SECRET` | Token verification | `secret` |
| `JWT_SERCET` | Token signing in auth-service | `secret` |
| `SMTP_HOST` | Mail server | `localhost` |
| `SMTP_PORT` | Mail port | `1025` |

## API endpoints

Paths are as declared in the API gateway.

| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/auth/register` | No | Create an account |
| POST | `/auth/login` | No | Get an access token |
| GET | `/auth/profile` | Token | Current user |
| GET | `/events` | No | List published events |
| GET | `/events/:id` | No | Event details |
| GET | `/events/my-event` | Yes | My events |
| POST | `/events` | Yes | Create an event |
| PUT | `/events/:id` | Yes | Update an event |
| POST | `/events/:id` | Yes | Publish an event |
| POST | `/tickets` | Yes | Purchase tickets |
| GET | `/tickets/my-ticket` | Yes | My tickets |
| GET | `/tickets/id` | Yes | Ticket details (route needs fixing) |
| POST | `/tickets/:id/cancel` | Yes | Cancel a ticket |
| POST | `/tickets/check-in` | Yes | Check in a ticket |
| GET | `/tickets/event/:eventId` | Yes | Tickets for an event |

## Kafka topics

| Topic | Published when |
|---|---|
| `user.registered` | A user registers |
| `user.login` | A user logs in |
| `event.created` | An event is created |
| `event.updated` | An event is updated, or a ticket is cancelled |
| `event.publich` | An event is published |
| `event.cancelled` | An event is cancelled |
| `event.purchased` | A ticket is purchased |
| `event.checked-in` | A ticket is checked in |

## Tests

```bash
pnpm test
pnpm test:e2e
```

## Known limitations

- Gateway and service paths do not match for events, ticket purchase and the personal list routes.
- The profile route reads a misspelled authorization header.
- Ticket email payloads are incomplete, and ticket and event cancellation share one topic.
- Concurrent purchases can exceed event capacity.
- The full Docker Compose stack needs corrected ports and service URLs.
- Authentication and internal service access need hardening. Do not deploy publicly yet.
