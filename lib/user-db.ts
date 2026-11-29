import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL!);

export async function getUserByEmail(email: string) {
  const users = await sql`
    SELECT id, name, email, password_hash
    FROM users
    WHERE email = ${email}
    LIMIT 1
  `;

  if (users.length === 0) return null;

  const user = users[0];

  return {
    id: String(user.id),
    name: user.name,
    email: user.email,
    passwordHash: user.password_hash,
  };
}