import { neon, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-http';
import * as schema from './schema';

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined in environment variables');
}

// Retry transient fetch failures (e.g., Neon cold-wake or stale keep-alive sockets in Node fetch)
neonConfig.fetchFunction = async (input: RequestInfo | URL, init?: RequestInit) => {
  const maxAttempts = 3;
  let lastError: unknown;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await fetch(input, init);
    } catch (error) {
      lastError = error;
      if (init?.signal?.aborted || attempt === maxAttempts - 1) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, 200 * (attempt + 1)));
    }
  }
  throw lastError;
};

const sql = neon(process.env.DATABASE_URL);
export const db = drizzle(sql, { schema });
