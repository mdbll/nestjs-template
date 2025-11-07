import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Inject,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger as WinstonLogger } from 'winston';
import { Prisma } from '@prisma/client';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER)
    private readonly logger: WinstonLogger,
  ) {}

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let error = 'InternalServerError';

    if (exception instanceof HttpException) {
      const res = exception.getResponse();
      status = exception.getStatus();

      if (typeof res === 'string') {
        message = res;
      } else if (typeof res === 'object') {
        message = (res as any).message || exception.message;
        error = (res as any).error || exception.name;
      }
    }

    else if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      status = HttpStatus.BAD_REQUEST;
      message = this.getPrismaMessage(exception);
      error = 'PrismaClientKnownRequestError';
    }

    else if (exception instanceof Prisma.PrismaClientValidationError) {
      status = HttpStatus.BAD_REQUEST;
      message = 'Invalid Prisma query or bad data.';
      error = 'PrismaClientValidationError';
    }

    else if (exception instanceof Error) {
      message = exception.message;
      error = exception.name || 'Error';
    }

    const errorResponse = {
      statusCode: status,
      error,
      message,
      path: request.url,
      method: request.method,
      timestamp: new Date().toISOString(),
    };

    if (status >= 500) {
      this.logger.error(message, { ...errorResponse, stack: (exception as any)?.stack });
    } else if (status >= 400) {
      this.logger.warn(message, errorResponse);
    } else {
      this.logger.info(message, errorResponse);
    }

    response.status(status).json(errorResponse);
  }

  private getPrismaMessage(exception: Prisma.PrismaClientKnownRequestError): string {
    switch (exception.code) {
      case 'P2002':
        return `Unique constraint failed on field: ${(exception.meta?.target as string[]).join(', ')}`;
      case 'P2025':
        return 'Record not found.';
      case 'P2003':
        return 'Foreign key constraint failed.';
      default:
        return `Database error: ${exception.message}`;
    }
  }
}
