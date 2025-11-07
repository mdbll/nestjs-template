import { Controller, Get, Query, Param, Patch, Delete, Body, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RolesGuard } from 'src/common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Audit } from 'src/audit/audit.decorator';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('users')
export class UsersController {
  constructor(private users: UsersService) {}

  @Roles('ADMIN')
  @Get()
  findAll(
    @Query('page') page = 1,
    @Query('limit') limit = 10,
    @Query('search') search?: string,
  ) {
    return this.users.findAll(Number(page), Number(limit), search);
  }

  @Roles('ADMIN', 'USER')
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.users.findOne(id);
  }

  @Roles('ADMIN', 'USER')
  @Patch(':id')
  @Audit('USER_UPDATED')
  update(@Param('id') id: string, @Body() data: any) {
    return this.users.update(id, data);
  }

  @Roles('ADMIN')
  @Patch(':id/deactivate')
  @Audit('USER_DEACTIVATED')
  deactivate(@Param('id') id: string) {
    return this.users.deactivate(id);
  }

  @Roles('ADMIN')
  @Delete(':id')
  @Audit('USER_DELETED')
  remove(@Param('id') id: string) {
    return this.users.remove(id);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  @Get('admin')
  getAdminData() {
    return { secret: 'Only ADMIN can access this route.' };
  }
}
