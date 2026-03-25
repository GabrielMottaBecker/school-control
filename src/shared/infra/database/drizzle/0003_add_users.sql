-- Migration: recreate users table with uuid PK, permissions array, teacherId FK
-- Drop old table if it exists (idempotent)
DROP TABLE IF EXISTS "users";

CREATE TABLE "users" (
  "id"          uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  "email"       text NOT NULL UNIQUE,
  "password"    text NOT NULL,
  "teacher_id"  uuid REFERENCES "teachers"("id"),
  "permissions" text[] NOT NULL DEFAULT '{}',
  "created_at"  timestamptz NOT NULL,
  "updated_at"  timestamptz NOT NULL
);
