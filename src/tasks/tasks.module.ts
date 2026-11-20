import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';
import {
  TASKS_LABEL,
  TASKS_OPTIONS,
  type TasksOptions,
} from './tasks.constants.js';

@Module({
  controllers: [TasksController],
  providers: [
    { provide: TasksService, useClass: TasksService },
    {
      provide: TASKS_OPTIONS,
      useValue: { defaultStatus: 'todo' } as TasksOptions,
    },
    {
      provide: TASKS_LABEL,
      useFactory: (options: TasksOptions) =>
        `New tasks start as ${options.defaultStatus}`,
      inject: [TASKS_OPTIONS],
    },
  ],
  // providers: [TasksService],
})
export class TasksModule {}
