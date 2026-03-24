// src/shared/infra/database/schema.ts
import {
  pgTable,
  serial,
  text,
  timestamp,
} from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  password: text('password').notNull(),
  role: text('role').notNull().default('admin'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Exporte todas as tabelas que você tem (students, teachers, etc.)
export const schema = {
  users,
  // ... adicione aqui as outras tabelas que já existem (students, teachers, etc.)
};