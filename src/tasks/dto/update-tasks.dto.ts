import type { TaskStatus } from '../tasks.type.js';

export class UpdateTasksDto {
  title?: string;
  status?: TaskStatus;
}
