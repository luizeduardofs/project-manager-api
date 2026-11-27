import { Global, Module } from '@nestjs/common';
import { ClockService } from './clock.service.js';

@Global()
@Module({
  imports: [],
  providers: [ClockService],
  exports: [ClockService],
})
export class ClockModule {}
