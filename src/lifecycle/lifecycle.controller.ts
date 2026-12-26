import { Controller, Get } from '@nestjs/common';
import { LifecycleDemoService } from './lifecycle-demo.service.js';

@Controller('lifecycle')
export class LifecycleController {
  constructor(private readonly lifeCycleDemoService: LifecycleDemoService) {}

  @Get()
  getSnapshot() {
    return this.lifeCycleDemoService.snapshot();
  }
}
