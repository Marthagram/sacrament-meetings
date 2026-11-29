import { readFileSync } from 'node:fs';
import bcrypt from 'bcryptjs';
import { neon } from '@neondatabase/serverless';

function loadEnv(fileName) {
  try {
    for (const line of readFileSync(fileName, 'utf8').split(/\r?\n/)) {
      const match = line.match(/^([A-Z][A-Z0-9_]*)=(.*)$/);
      if (!match) continue;

      let value = match[2].trim();
      if (
        (value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'"))
      ) {
        value = value.slice(1, -1);
      }

      process.env[match[1]] ??= value;
    }
  } catch {
    // Environment file is optional.
  }
}

loadEnv('.env');
loadEnv('.env.local');

const name = process.env.OWNER_NAME?.trim();
const email = process.env.OWNER_EMAIL?.trim().toLowerCase();
const password = process.env.OWNER_PASSWORD;

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is missing.');
}
if (!name || !email || !password) {
  throw new Error(
    'Set OWNER_NAME, OWNER_EMAIL, and OWNER_PASSWORD before running this script.',
  );
}
if (password.length < 6) {
  throw new Error('OWNER_PASSWORD must contain at least 6 characters.');
}
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  throw new Error('OWNER_EMAIL must be a valid email address.');
}

const sql = neon(process.env.DATABASE_URL);

await sql`
  CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL
  )
`;

const passwordHash = await bcrypt.hash(password, 12);

await sql`
  INSERT INTO users (name, email, password_hash)
  VALUES (${name}, ${email}, ${passwordHash})
  ON CONFLICT (email)
  DO UPDATE SET
    name = EXCLUDED.name,
    password_hash = EXCLUDED.password_hash
`;

console.log(`Owner account is ready for ${email}.`);
