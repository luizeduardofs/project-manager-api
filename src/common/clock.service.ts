import { Injectable } from '@nestjs/common';

@Injectable()
export class ClockService {
  public now() {
    return new Date();
  }
}
