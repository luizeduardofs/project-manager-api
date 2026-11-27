import {
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';
import type { TaskStatus } from '../tasks.type.js';

export class UpdateTasksDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  title?: string;

  @IsOptional()
  @IsIn(['todo', 'done'])
  status?: TaskStatus;
}
