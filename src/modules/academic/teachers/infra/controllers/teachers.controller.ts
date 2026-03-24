import { TeacherDto } from "@academic/teachers/application/dto/teacher.dto";
import { JwtAuthGuard } from 'src/modules/auth/infra/guards/jwt-auth.guard';
import { RolesGuard } from 'src/modules/auth/infra/guards/roles.guard';
import { Roles } from 'src/modules/auth/infra/decorators/roles.decorator';
import { CreateTeacherService } from "@academic/teachers/application/services/create-teacher.service";
import { EditTeacherService } from "@academic/teachers/application/services/edit-teacher.service";
import { ListTeachersService } from "@academic/teachers/application/services/list-teachers.service";
import { RemoveTeacherService } from "@academic/teachers/application/services/remove-teacher.service";
import { ReturnTeacherService } from "@academic/teachers/application/services/return-teacher.service";
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  UseGuards,
} from "@nestjs/common";

@Controller("teachers")
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles('admin')
export class TeachersController {
  constructor(
    private readonly createTeacherService: CreateTeacherService,
    private readonly editTeacherService: EditTeacherService,
    private readonly listTeachersService: ListTeachersService,
    private readonly returnTeacherService: ReturnTeacherService,
    private readonly removeTeacherService: RemoveTeacherService,
  ) {}

  @Get()
  async findAll() {
    return this.listTeachersService.execute();
  }

  @Get(":id")
  async findById(@Param("id") id: string) {
    return this.returnTeacherService.executeById(id);
  }

  @Post()
  async create(@Body() body: TeacherDto) {
    return this.createTeacherService.execute(body);
  }

  @Put(":id")
  async update(@Param("id") id: string, @Body() body: TeacherDto) {
    return this.editTeacherService.execute(id, body);
  }

  @Delete(":id")
  async remove(@Param("id") id: string) {
    return this.removeTeacherService.execute(id);
  }
}
