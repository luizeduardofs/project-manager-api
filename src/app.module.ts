import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { TasksModule } from './tasks/tasks.module.js';
import { ReportsModule } from './reports/reports.module.js';
import { ClockModule } from './common/clock.module.js';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { TimingInterceptors } from './common/interceptors/timing.interceptor.js';

@Module({
  imports: [TasksModule, ReportsModule, ClockModule],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_INTERCEPTOR,
      useClass: TimingInterceptors,
    },
  ],
})
export class AppModule {}
