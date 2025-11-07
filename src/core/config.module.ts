import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import app from '../configs/app.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [app],
    }),
  ],
})
export class AppConfigModule {}
