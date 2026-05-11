import 'dotenv/config';
import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { Pool } from 'pg';
import * as schema from './schema';
import { drizzle } from 'drizzle-orm/node-postgres';

@Injectable()
export class DatabaseService implements OnModuleDestroy {
  private pool: Pool;
  public db!: ReturnType<typeof drizzle>;

  constructor() {
    const connectionString =
      // 'postgresql://eventflowapp:eventflow_password@localhost:5432/eventflowapp?schema=public';
      process.env.DATABASE_URL;
    console.log(connectionString);

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call
    this.pool = new Pool({ connectionString });

    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    this.db = drizzle(this.pool, { schema });

    console.log('Database connected');
  }

  async onModuleDestroy() {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    await this.pool.end();
    console.log('Database connection closed');
  }

  get schema() {
    return schema;
  }
}
