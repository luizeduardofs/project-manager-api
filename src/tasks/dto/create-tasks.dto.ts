import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateTasksDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(100)
  title!: string;
}
