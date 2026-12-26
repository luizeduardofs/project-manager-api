import { Module } from '@nestjs/common';
import { LifecycleDemoService } from './lifecycle-demo.service.js';
import { LifecycleController } from './lifecycle.controller.js';

@Module({
  providers: [LifecycleDemoService],
  controllers: [LifecycleController],
})
export class LifeCycleModule {}
