import {
  MiddlewareConsumer,
  Module,
  NestModule,
  Logger,
} from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';

import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { LoggerMiddleware } from './common/middleware/logger.middleware';
import { LoggerModule } from './common/logger/logger.module';

import appConfig from './configs/app.config';
import jwtConfig from './configs/jwt.config';
import { AuditModule } from './audit/audit.module';
import { MailModule } from './mail/mail.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, jwtConfig],
      validationSchema: Joi.object({
        PORT: Joi.number().default(3000),
        NODE_ENV: Joi.string()
          .valid('development', 'production', 'test')
          .default('development'),

        JWT_ACCESS_SECRET: Joi.string().required(),
        JWT_REFRESH_SECRET: Joi.string().required(),
        JWT_ACCESS_EXPIRES: Joi.string().default('15m'),
        JWT_REFRESH_EXPIRES: Joi.string().default('7d'),

        DATABASE_URL: Joi.string().uri().required(),
      }),
    }),

    LoggerModule,

    ThrottlerModule.forRoot([
      {
        ttl: 60, // durée de la fenêtre en secondes
        limit: 10, // max 10 requêtes par minute par IP
      },
    ]),
    MailModule,
    AuditModule,
    AuthModule,
    UsersModule,
  ],

  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule implements NestModule {
  private readonly logger = new Logger(AppModule.name);

  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggerMiddleware).forRoutes('*');
    this.logger.log('LoggerMiddleware applied globally');
  }
}
