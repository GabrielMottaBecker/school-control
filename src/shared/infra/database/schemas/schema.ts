// Central Drizzle schema barrel
// NOTE: drizzle.config.ts uses glob "src/modules/**/infra/database/schemas/*.ts"
// so all schemas are picked up automatically for migrations.
// This file is used for manual imports only.

// Path from src/shared/infra/database/schemas/ to src/modules/:
// go up 4 levels (../../../../) to reach src/, then into modules/
export { usersSchema } from "../../../../modules/users/infra/database/schemas/user.schema";
export { teachersSchema } from "../../../../modules/academic/teachers/infra/database/schemas/teacher.schema";
export { studentsSchema } from "../../../../modules/academic/students/infra/database/schemas/student.schema";
