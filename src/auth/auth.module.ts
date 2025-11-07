import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtAccessStrategy } from './strategies/jwt-access.strategy';
import { PrismaClient } from '@prisma/client';
import { MailService } from 'src/mail/mail.service';

@Module({
  imports: [PassportModule, JwtModule.register({})],
  providers: [AuthService, MailService, JwtAccessStrategy, PrismaClient],
  controllers: [AuthController],
})
export class AuthModule {}
