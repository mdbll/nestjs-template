import { registerAs } from '@nestjs/config';
import { ENV } from 'src/common/config/constants';

export default registerAs('jwt', () => ({
  accessSecret: ENV.JWT_ACCESS_SECRET,
  refreshSecret: ENV.JWT_REFRESH_SECRET,
  accessExpires: ENV.JWT_ACCESS_EXPIRES,
  refreshExpires: ENV.JWT_REFRESH_EXPIRES,
}));
