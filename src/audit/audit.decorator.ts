import { SetMetadata } from '@nestjs/common';

export const AUDIT_ACTION_KEY = 'auditAction';

/**
 * Décorateur pour tracer une action spécifique dans les logs d’audit
 * @example
 * @Audit('USER_DELETED')
 * @Delete(':id')
 * async deleteUser() { ... }
 */
export const Audit = (action: string) => SetMetadata(AUDIT_ACTION_KEY, action);
