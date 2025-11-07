import { Injectable, Logger, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import chalk from 'chalk';

@Injectable()
export class LoggerMiddleware implements NestMiddleware {
  private readonly logger = new Logger('HTTP');

  use(req: Request, res: Response, next: NextFunction): void {
    const { method, originalUrl } = req;
    const ip = req.ip || req.connection.remoteAddress;
    const userAgent = req.headers['user-agent'] || 'Unknown';
    const user = (req as any).user?.email ?? 'Anonymous';
    const start = Date.now();

    res.on('finish', () => {
      const duration = Date.now() - start;
      const { statusCode } = res;

      const logData = {
        timestamp: new Date().toISOString(),
        method,
        url: originalUrl,
        statusCode,
        duration: `${duration}ms`,
        ip,
        userAgent,
        user,
      };

      const message = JSON.stringify(logData);

      if (statusCode >= 500) this.logger.error(message);
      else if (statusCode >= 400) this.logger.warn(message);
      else this.logger.log(message);

      const color =
        statusCode >= 500
          ? chalk.red
          : statusCode >= 400
          ? chalk.yellow
          : chalk.green;

      this.logger.log(
        color(`[${method}] ${originalUrl} → ${statusCode} (${duration}ms) [${user}]`),
      );
    });

    next();
  }
}
