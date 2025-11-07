import { utilities as nestWinstonModuleUtilities } from 'nest-winston';
import * as winston from 'winston';

export const winstonConfig: winston.LoggerOptions = {
  transports: [
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.ms(),
        winston.format.colorize(),
        nestWinstonModuleUtilities.format.nestLike('App', { prettyPrint: true }),
      ),
    }),

    new winston.transports.File({
      filename: 'logs/app.log',
      dirname: 'logs',
      level: 'info',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json(),
      ),
      maxsize: 5_000_000, // rotation à 5Mo
      maxFiles: 5,
    }),

    new winston.transports.File({
      filename: 'logs/errors.log',
      dirname: 'logs',
      level: 'error',
      format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json(),
      ),
    }),
  ],
};
