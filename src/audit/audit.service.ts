import { Injectable } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class AuditService {
  constructor(private readonly prisma: PrismaClient) {}

  async log(data: {
    userId?: string;
    action: string;
    route: string;
    method: string;
    statusCode: number;
    ip?: string;
    userAgent?: string;
  }) {
    await this.prisma.auditLog.create({ data });
  }

  async findAll(filters: { userId?: string; action?: string; statusCode?: number }) {
    const where: any = {};

    if (filters.userId) where.userId = filters.userId;
    if (filters.action) where.action = { contains: filters.action, mode: 'insensitive' };
    if (filters.statusCode) where.statusCode = Number(filters.statusCode);

    return this.prisma.auditLog.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      include: { user: true },
    });
  }
}
