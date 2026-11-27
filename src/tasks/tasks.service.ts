import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import type { Task } from './tasks.type.js';
import { CreateTasksDto } from './dto/create-tasks.dto.js';
import { UpdateTasksDto } from './dto/update-tasks.dto.js';
import { TASKS_OPTIONS, type TasksOptions } from './tasks.constants.js';

@Injectable()
export class TasksService {
  constructor(@Inject(TASKS_OPTIONS) private readonly options: TasksOptions) {}

  private readonly tasks: Task[] = [];
  private nextId: number = 1;

  public create(dto: CreateTasksDto): Task {
    const task: Task = {
      id: this.nextId++,
      title: dto.title,
      status: this.options.defaultStatus,
    };
    this.tasks.push(task);
    return task;
  }

  public findAll(): Task[] {
    return this.tasks;
  }

  public findOne(id: number): Task {
    const task = this.tasks.find((value) => value.id === id);

    if (!task) throw new NotFoundException('Task not found');

    return task;
  }

  public update(id: number, dto: UpdateTasksDto): Task {
    const task = this.findOne(id);

    if (dto.title !== undefined) task.title = dto.title;
    if (dto.status !== undefined) task.status = dto.status;

    return task;
  }

  public remove(id: number): void {
    const task = this.findOne(id);
    if (!task) throw new NotFoundException('Task not found');

    const index = this.tasks.findIndex((task) => task.id === id);
    this.tasks.splice(index, 1);
  }
}
