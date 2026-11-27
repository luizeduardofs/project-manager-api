import { MiddlewareConsumer, Module, NestModule } from '@nestjs/common';
import { TasksController } from './tasks.controller.js';
import { TasksService } from './tasks.service.js';
import {
  TASKS_LABEL,
  TASKS_OPTIONS,
  TASKS_SERVICE_ALIAS,
  type TasksOptions,
} from './tasks.constants.js';
import { RequestLoggerMiddleware } from '../common/middleware/request-logger.middleware.js';
import { DemoAuthGuard } from '../common/guards/demo-auth.guard.js';
import { RolesGuard } from '../common/guards/roles.guard.js';

@Module({
  controllers: [TasksController],
  providers: [
    DemoAuthGuard,
    RolesGuard,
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
    {
      provide: TASKS_SERVICE_ALIAS,
      useExisting: TasksService,
    },
  ],
  exports: [TasksService],
})
export class TasksModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestLoggerMiddleware).forRoutes(TasksController);
  }
}
