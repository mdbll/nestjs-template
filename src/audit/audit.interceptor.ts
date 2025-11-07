import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable, tap } from 'rxjs';
import { AuditService } from './audit.service';
import { AUDIT_ACTION_KEY } from './audit.decorator';

@Injectable()
export class AuditInterceptor implements NestInterceptor {
  constructor(
    private readonly audit: AuditService,
    private readonly reflector: Reflector,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const user = req.user;
    const { method, originalUrl, ip, headers } = req;
    const userAgent = headers['user-agent'];
    const start = Date.now();

    const auditAction =
      this.reflector.get<string>(AUDIT_ACTION_KEY, context.getHandler()) ??
      `${method} ${originalUrl}`;

    return next.handle().pipe(
      tap(() => {
        const res = context.switchToHttp().getResponse();
        const duration = Date.now() - start;

        this.audit.log({
          userId: user?.sub,
          action: auditAction,
          route: originalUrl,
          method,
          statusCode: res.statusCode,
          ip,
          userAgent,
        });

        console.log(
          `📜 [AUDIT] ${auditAction} (${method} ${originalUrl}) → ${res.statusCode} in ${duration}ms`,
        );
      }),
    );
  }
}
