import {
  IsArray,
  IsEmail,
  IsOptional,
  IsString,
  IsUUID,
  MinLength,
} from "class-validator";

export class CreateUserDto {
  @IsEmail()
  email: string = "";

  @IsString()
  @MinLength(6)
  password: string = "";

  @IsOptional()
  @IsUUID()
  teacherId?: string;

  @IsArray()
  @IsString({ each: true })
  permissions: string[] = [];
}
