import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

const dbUrl = (
  process.env.DATABASE_URL ||
  'postgres://eventflowapp:eventflow_password@postgres:5433/eventflowapp'
).replace('?schema=public', '');

console.log('DATABASE_URL =>', dbUrl);

export default defineConfig({
  schema: './libs/database/src/schema',
  out: './drizzle/migrations',
  dialect: 'postgresql',
  dbCredentials: {
    url: dbUrl,
  },
});
