import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  Patch,
  Delete,
  Inject,
} from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { CreateTasksDto } from './dto/create-tasks.dto.js';
import { UpdateTasksDto } from './dto/update-tasks.dto.js';
import { TASKS_LABEL, TASKS_SERVICE_ALIAS } from './tasks.constants.js';

@Controller('tasks')
export class TasksController {
  constructor(
    private readonly tasksService: TasksService,
    @Inject(TASKS_LABEL) private readonly tasksLable: string,
    @Inject(TASKS_SERVICE_ALIAS)
    private readonly tasksAlias: TasksService,
  ) {
    console.log(this.tasksLable);
    console.log(
      'Same service instance:',
      this.tasksService === this.tasksAlias,
    );
  }

  @Get()
  public findAll() {
    return this.tasksService.findAll();
  }

  @Post()
  public create(@Body() dto: CreateTasksDto) {
    return this.tasksService.create(dto);
  }

  @Get(':id')
  public findOne(@Param('id', ParseIntPipe) id: number) {
    return this.tasksService.findOne(id);
  }

  @Patch(':id')
  public update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTasksDto,
  ) {
    return this.tasksService.update(id, dto);
  }

  @Delete(':id')
  public remove(@Param('id', ParseIntPipe) id: number) {
    return this.tasksService.remove(id);
  }
}
