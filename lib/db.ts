import 'server-only';
import { Pool } from 'pg';

const store = globalThis as typeof globalThis & { sopetranPool?: Pool };
export function db() {
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL no configurada');
  return store.sopetranPool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 5, connectionTimeoutMillis: 5000, options: '-c search_path=sopetran_stereo' });
}
export const databaseConfigured = () => Boolean(process.env.DATABASE_URL);
