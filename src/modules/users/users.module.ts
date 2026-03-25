import { Module } from "@nestjs/common";
import { DatabaseModule } from "../../shared/infra/database/database.module";
import { UserService } from "./application/services/user.service";
import { USER_REPOSITORY } from "./domain/repositories/user-repository.interface";
import { UsersController } from "./infra/controllers/users.controller";
import { DrizzleUserRepository } from "./infra/repositories/drizzle-user.repository";

@Module({
  imports: [DatabaseModule],
  controllers: [UsersController],
  providers: [
    UserService,
    {
      provide: USER_REPOSITORY,
      useClass: DrizzleUserRepository,
    },
  ],
  exports: [UserService],
})
export class UsersModule {}
