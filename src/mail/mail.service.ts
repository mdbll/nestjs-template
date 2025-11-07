import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import { ENV } from 'src/common/config/constants';

@Injectable()
export class MailService {
  constructor(private readonly mailer: MailerService) {}

  async sendWelcomeEmail(to: string, name: string) {
    try {
        const team = ENV.APP_NAME;
        await this.mailer.sendMail({
            to,
            subject: 'Bienvenue à bord ! 🎉',
            template: './welcome',
            context: {
            name,
            team,
            },
        });
        console.log(`Email de bienvenue envoyé à ${to}`);
        } catch (error) {
        console.error('Erreur lors de l\'envoi de l\'email de bienvenue :', error);
        }
  }

  async sendPasswordReset(to: string, resetLink: string) {
    await this.mailer.sendMail({
      to,
      subject: 'Réinitialisation de votre mot de passe 🔐',
      template: './password-reset',
      context: {
        resetLink,
      },
    });
  }
}
