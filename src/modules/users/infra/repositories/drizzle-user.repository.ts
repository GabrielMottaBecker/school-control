import { Injectable } from "@nestjs/common";
import { eq } from "drizzle-orm";
import { DrizzleService } from "../../../../shared/infra/database/drizzle.service";
import { User } from "../../domain/models/user.entity";
import type { UserRepository } from "../../domain/repositories/user-repository.interface";
import { usersSchema } from "../database/schemas/user.schema";

@Injectable()
export class DrizzleUserRepository implements UserRepository {
  constructor(private readonly drizzleService: DrizzleService) {}

  async create(user: User): Promise<void> {
    const now = new Date();
    await this.drizzleService.db.insert(usersSchema).values({
      email: user.email,
      password: user.password,
      teacherId: user.teacherId ?? null,
      permissions: user.permissions,
      createdAt: now,
      updatedAt: now,
    });
  }

  async update(user: User): Promise<void> {
    await this.drizzleService.db
      .update(usersSchema)
      .set({
        email: user.email,
        password: user.password,
        teacherId: user.teacherId ?? null,
        permissions: user.permissions,
        updatedAt: new Date(),
      })
      .where(eq(usersSchema.id, user.id!));
  }

  async delete(id: string): Promise<void> {
    await this.drizzleService.db
      .delete(usersSchema)
      .where(eq(usersSchema.id, id));
  }

  async findAll(): Promise<User[]> {
    const rows = await this.drizzleService.db.select().from(usersSchema);
    return rows
      .map((row) =>
        User.restore({
          id: row.id,
          email: row.email,
          password: row.password,
          teacherId: row.teacherId,
          permissions: row.permissions,
          createdAt: row.createdAt,
          updatedAt: row.updatedAt,
        }),
      )
      .filter((u): u is User => u !== null);
  }

  async findById(id: string): Promise<User | null> {
    const [row] = await this.drizzleService.db
      .select()
      .from(usersSchema)
      .where(eq(usersSchema.id, id))
      .limit(1);

    return User.restore(
      row
        ? {
            id: row.id,
            email: row.email,
            password: row.password,
            teacherId: row.teacherId,
            permissions: row.permissions,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
          }
        : undefined,
    );
  }

  async findByEmail(email: string): Promise<User | null> {
    const [row] = await this.drizzleService.db
      .select()
      .from(usersSchema)
      .where(eq(usersSchema.email, email))
      .limit(1);

    return User.restore(
      row
        ? {
            id: row.id,
            email: row.email,
            password: row.password,
            teacherId: row.teacherId,
            permissions: row.permissions,
            createdAt: row.createdAt,
            updatedAt: row.updatedAt,
          }
        : undefined,
    );
  }
}
