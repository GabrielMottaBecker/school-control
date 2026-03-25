import * as studentsSchema from "@academic/students/infra/database/schemas/student.schema";
import * as teachersSchema from "@academic/teachers/infra/database/schemas/teacher.schema";
import * as usersSchemaModule from "../../../modules/users/infra/database/schemas/user.schema";
import { Injectable, type OnModuleDestroy } from "@nestjs/common";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const schema = { ...studentsSchema, ...teachersSchema, ...usersSchemaModule };

@Injectable()
export class DrizzleService implements OnModuleDestroy {
  private readonly pool: Pool;
  public readonly db;

  constructor() {
    this.pool = new Pool({
      connectionString: process.env.DATABASE_URL,
    });

    this.db = drizzle(this.pool, { schema });
  }

  async onModuleDestroy() {
    await this.pool.end();
  }
}
