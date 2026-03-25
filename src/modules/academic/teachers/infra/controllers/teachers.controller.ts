import { TeacherDto } from "../../application/dto/teacher.dto";
import { CreateTeacherService } from "../../application/services/create-teacher.service";
import { EditTeacherService } from "../../application/services/edit-teacher.service";
import { ListTeachersService } from "../../application/services/list-teachers.service";
import { RemoveTeacherService } from "../../application/services/remove-teacher.service";
import { ReturnTeacherService } from "../../application/services/return-teacher.service";
import { Permission } from "../../../../../shared/domain/enums/permission.enum";
import { RequirePermissions } from "../../../../../shared/infra/decorators/permissions.decorator";
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from "@nestjs/common";

@Controller("teachers")
export class TeachersController {
  constructor(
    private readonly createTeacherService: CreateTeacherService,
    private readonly editTeacherService: EditTeacherService,
    private readonly listTeachersService: ListTeachersService,
    private readonly returnTeacherService: ReturnTeacherService,
    private readonly removeTeacherService: RemoveTeacherService,
  ) {}

  @Get()
  @RequirePermissions(Permission.TEACHERS_READ)
  async findAll() {
    return this.listTeachersService.execute();
  }

  @Get(":id")
  @RequirePermissions(Permission.TEACHERS_READ)
  async findById(@Param("id") id: string) {
    return this.returnTeacherService.executeById(id);
  }

  @Post()
  @RequirePermissions(Permission.TEACHERS_WRITE)
  async create(@Body() body: TeacherDto) {
    return this.createTeacherService.execute(body);
  }

  @Put(":id")
  @RequirePermissions(Permission.TEACHERS_WRITE)
  async update(@Param("id") id: string, @Body() body: TeacherDto) {
    return this.editTeacherService.execute(id, body);
  }

  @Delete(":id")
  @RequirePermissions(Permission.TEACHERS_DELETE)
  async remove(@Param("id") id: string) {
    return this.removeTeacherService.execute(id);
  }
}
