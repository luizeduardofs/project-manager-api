import { Injectable } from '@nestjs/common';
import { TasksService } from '../tasks/tasks.service.js';
import { ClockService } from '../common/clock.service.js';

@Injectable()
export class ReportsService {
  constructor(
    private readonly tasksService: TasksService,
    private readonly clockService: ClockService,
  ) {}

  public summary(): {
    total: number;
    completed: number;
    generatedAt: string;
  } {
    const tasks = this.tasksService.findAll();
    return {
      total: tasks.length,
      completed: tasks.filter((value) => value.status === 'done').length,
      generatedAt: this.clockService.now().toISOString(),
    };
  }
}
