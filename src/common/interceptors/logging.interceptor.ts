import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, tap } from 'rxjs';
import chalk from 'chalk';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger('HTTP');

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const { method, originalUrl } = req;
    const user = req.user?.email ?? 'Anonymous';
    const ip = req.ip || req.connection.remoteAddress;
    const userAgent = req.headers['user-agent'] || 'Unknown';
    const start = Date.now();

    return next.handle().pipe(
      tap(() => {
        const duration = Date.now() - start;
        const res = context.switchToHttp().getResponse();
        const { statusCode } = res;

        const log = {
          timestamp: new Date().toISOString(),
          method,
          url: originalUrl,
          statusCode,
          duration: `${duration}ms`,
          user,
          ip,
          userAgent,
        };

        const color =
          statusCode >= 500
            ? chalk.red
            : statusCode >= 400
            ? chalk.yellow
            : chalk.green;

        this.logger.log(color(`[${method}] ${originalUrl} → ${statusCode} (${duration}ms) [${user}]`));
        this.logger.debug(JSON.stringify(log));
      }),
    );
  }
}
