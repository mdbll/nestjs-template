import { Module } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import { join } from 'path';
import { ENV } from '../common/config/constants';
import { MailService } from './mail.service';

@Module({
  imports: [
    MailerModule.forRoot({
      transport: {
        host: ENV.MAIL_HOST,
        port: ENV.MAIL_PORT,
        secure: true, 
        auth: {
          user: ENV.MAIL_USER,
          pass: ENV.MAIL_PASS,
        },
      },
      defaults: {
        from: `${ENV.APP_NAME} <${ENV.MAIL_FROM}>`,
      },
      template: {
        dir: join(process.cwd(), 'src/mail/templates'),
        adapter: new HandlebarsAdapter(),
        options: {
          strict: true,
        },
      },
    }),
  ],
  providers: [MailService],
  exports: [MailService],
})
export class MailModule {}
