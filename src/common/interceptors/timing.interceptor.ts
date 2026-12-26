import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { finalize, Observable, tap } from 'rxjs';

@Injectable()
export class TimingInterceptors implements NestInterceptor {
  intercept(contect: ExecutionContext, next: CallHandler): Observable<unknown> {
    const started = Date.now();

    return next.handle().pipe(
      tap({
        next: () => console.log('[interceptor]: successful result'),
        error: () => console.error('[interceptor]: downstream error'),
      }),
      finalize(() =>
        console.log(`[interceptor]: finished in ${Date.now() - started}ms`),
      ),
    );
  }
}
