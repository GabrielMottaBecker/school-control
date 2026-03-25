import { Body, Controller, Get, Param, Post } from "@nestjs/common";
import { RequirePermissions } from "../../../../shared/infra/decorators/permissions.decorator";
import { Permission } from "../../../../shared/domain/enums/permission.enum";
import { Public } from "../../../../shared/infra/decorators/public.decorator";
import { CreateUserDto } from "../../application/dto/create-user.dto";
import { UserService } from "../../application/services/user.service";
import type { User } from "../../domain/models/user.entity";

@Controller("users")
export class UsersController {
  constructor(private readonly userService: UserService) {}

  @Post()
  @Public()
  async create(@Body() body: CreateUserDto) {
    await this.userService.create(body);
    return { message: "User created successfully" };
  }

  @Get()
  @RequirePermissions(Permission.USERS_READ)
  async findAll() {
    const users = await this.userService.findAll();
    return users.map((u: User) => ({
      id: u.id,
      email: u.email,
      teacherId: u.teacherId,
      permissions: u.permissions,
    }));
  }

  @Get(":id")
  @RequirePermissions(Permission.USERS_READ)
  async findById(@Param("id") id: string) {
    const u = await this.userService.findById(id);
    return {
      id: u.id,
      email: u.email,
      teacherId: u.teacherId,
      permissions: u.permissions,
    };
  }
}
