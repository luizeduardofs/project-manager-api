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
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { TasksService } from './tasks.service.js';
import { CreateTasksDto } from './dto/create-tasks.dto.js';
import { UpdateTasksDto } from './dto/update-tasks.dto.js';
import { TASKS_LABEL, TASKS_SERVICE_ALIAS } from './tasks.constants.js';
import { DemoAuthGuard } from '../common/guards/demo-auth.guard.js';
import { RolesGuard } from '../common/guards/roles.guard.js';
import { Roles } from '../common/decorators/roles.decorator.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';
import type { DemoUser } from '../common/types/authenticated-request.js';
import { log } from 'console';

@Controller('tasks')
@UseGuards(DemoAuthGuard, RolesGuard)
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
  @Roles('admin')
  public create(@Body() dto: CreateTasksDto, @CurrentUser() user: DemoUser) {
    console.log(`[Current user]:`, user);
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
  @HttpCode(HttpStatus.NO_CONTENT)
  public remove(@Param('id', ParseIntPipe) id: number) {
    return this.tasksService.remove(id);
  }
}
