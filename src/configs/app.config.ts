import { registerAs } from '@nestjs/config';
import { ENV } from 'src/common/config/constants';

export default registerAs('app', () => ({
  name: ENV.APP_NAME,
  port: ENV.PORT,
  env: ENV.NODE_ENV,
}));
