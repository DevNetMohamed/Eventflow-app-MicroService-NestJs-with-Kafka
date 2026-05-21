<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

[NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).
# 🎟️ Eventflow App — Microservices with NestJS & Kafka

A production-ready event management platform built with a microservices architecture using NestJS, Apache Kafka, PostgreSQL, and Docker.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Services](#services)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Kafka Topics](#kafka-topics)
- [Docker Deployment](#docker-deployment)
- [Running Tests](#running-tests)

---

## Overview

Eventflow is a scalable event ticketing platform where users can register, browse events, purchase tickets, and receive email notifications — all powered by an event-driven microservices architecture.

---

## Architecture

```
                        ┌─────────────────┐
                        │   API Gateway   │  :3000
                        │  (HTTP Entry)   │
                        └────────┬────────┘
                                 │
              ┌──────────────────┼──────────────────┐
              │                  │                  │
     ┌────────▼───────┐ ┌────────▼───────┐ ┌───────▼────────┐
     │  Auth Service  │ │ Events Service │ │Tickets Service │
     │    :2025       │ │    :3002       │ │    :3003       │
     └────────┬───────┘ └────────┬───────┘ └───────┬────────┘
              │                  │                  │
              └──────────────────┼──────────────────┘
                                 │
                        ┌────────▼────────┐
                        │  Apache Kafka   │
                        └────────┬────────┘
                                 │
                   ┌─────────────▼─────────────┐
                   │   Notifications Service   │
                   │          :3006            │
                   └───────────────────────────┘
                                 │
                        ┌────────▼────────┐
                        │    MailHog      │  :8025
                        └─────────────────┘
```

---

## Services

| Service | Port | Description |
|---|---|---|
| **api-gateway** | 3000 | Single entry point — routes requests to microservices |
| **auth-service** | 2025 | User registration, login, JWT authentication |
| **events-service** | 3002 | Create, update, delete, and browse events |
| **tickets-service** | 3003 | Purchase and manage tickets |
| **notifications-service** | 3006 | Sends emails via Kafka events (MailHog) |

---

## Tech Stack

| Category | Technology |
|---|---|
| Framework | NestJS (Monorepo) |
| Language | TypeScript |
| Message Broker | Apache Kafka (KafkaJS) |
| Database | PostgreSQL + Drizzle ORM |
| Authentication | JWT + Passport |
| Email | Nodemailer + MailHog |
| Containerization | Docker + Docker Compose |
| Package Manager | pnpm |
| Testing | Jest + ts-jest |

---

## Project Structure

```
Eventflow-app-MicroService-NestJs-with-Kafka/
├── apps/
│   ├── api-gateway/          # HTTP gateway — routes to microservices
│   │   └── src/
│   │       ├── auth/         # Auth proxy routes
│   │       ├── events/       # Events proxy routes
│   │       └── tickets/      # Tickets proxy routes
│   ├── auth-service/         # Authentication microservice
│   ├── events-service/       # Events management microservice
│   ├── tickets-service/      # Tickets purchasing microservice
│   └── notifications-service/ # Email notifications microservice
│       └── src/
│           └── email.service.ts
├── libs/
│   ├── common/               # Shared DTOs, interfaces, constants, utils
│   │   └── src/
│   │       ├── dto/          # register, login, create-event, purchase-ticket...
│   │       ├── interfaces/   # user, response interfaces
│   │       └── utils/
│   ├── database/             # Drizzle ORM setup & schemas
│   │   └── src/
│   │       └── schema/       # users, events, tickets tables
│   └── kafka/                # Kafka module, service & topic constants
├── Dockerfile
├── docker-compose.yml
├── nest-cli.json
├── package.json
└── pnpm-lock.yaml
```

---

## Getting Started

### Prerequisites

- Node.js v20+
- pnpm
- Docker & Docker Compose

### Installation

```bash
# Clone the repository
git clone https://github.com/DevNetMohamed/Eventflow-app-MicroService-NestJs-with-Kafka.git
cd Eventflow-app-MicroService-NestJs-with-Kafka

# Install dependencies
pnpm install
```

### Run infrastructure (Kafka, PostgreSQL, MailHog)

```bash
docker compose up -d postgres kafka zookeeper mailhog
```

### Run a service locally

```bash
# Auth service
pnpm run start:dev auth-service

# Events service
pnpm run start:dev events-service

# Tickets service
pnpm run start:dev tickets-service

# Notifications service
pnpm run start:dev notifications-service

# API Gateway
pnpm run start:dev api-gateway
```

---

## Environment Variables

Create a `.env` file in the project root:

```env
# Database
DATABASE_URL=postgres://eventflowapp:eventflow_password@localhost:5432/eventflowapp

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d

# Kafka
KAFKA_BROKER=localhost:9092

# Email (MailHog for local dev)
SMTP_HOST=localhost
SMTP_PORT=1025

# Service Ports
PORT=3000                # api-gateway
AUTH_SERVICE_PORT=2025
EVENTS_SERVICE_PORT=3002
TICKETS_SERVICE_PORT=3003
NOTIFICATIONS_SERVICE_PORT=3006
```

> **Note:** When running inside Docker, replace `localhost` with the service name (e.g. `postgres`, `kafka`, `mailhog`)

---

## API Endpoints

### Auth — `/` (via api-gateway)

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/register` | Register a new user | No |
| POST | `/login` | Login and get JWT token | No |
| GET | `/profile` | Get current user profile | Yes |

### Events — `/events`

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/events` | Get all events | No |
| POST | `/events` | Create a new event | Yes |
| PUT | `/events/:id` | Update an event | Yes |
| DELETE | `/events/:id` | Delete an event | Yes |

### Tickets — `/tickets`

| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/tickets/purchase` | Purchase a ticket | Yes |
| GET | `/tickets` | Get user tickets | Yes |
| POST | `/tickets/check-in` | Check in a ticket | Yes |

---

## Kafka Topics

| Topic | Producer | Consumer | Description |
|---|---|---|---|
| `user.registered` | auth-service | notifications-service | Sends welcome email |
| `ticket.purchased` | tickets-service | notifications-service | Sends ticket confirmation email |
| `ticket.cancelled` | tickets-service | notifications-service | Sends cancellation email |
| `event.cancelled` | events-service | notifications-service | Sends event cancellation to organizer |

---

## Docker Deployment

### Build locally first (required if behind corporate firewall)

```bash
pnpm install
pnpm run build notifications-service
# repeat for each service
```

### Run all services

```bash
docker compose up -d
```

### Run a specific service

```bash
docker compose up -d notifications-service
```

### View logs

```bash
docker compose logs -f notifications-service
```

---

## Running Tests

```bash
# Unit tests
pnpm run test

# Watch mode
pnpm run test:watch

# Test coverage
pnpm run test:cov

# E2E tests
pnpm run test:e2e
```

---

## 📬 Email Testing

MailHog is used for local email testing. After running Docker Compose, visit:

```
http://localhost:8025
```

All emails sent by the notifications-service will appear here.

---

## 📄 License

MIT License — feel free to use and modify.

---

<p align="center">Built with ❤️ using NestJS, Kafka & Docker</p>
