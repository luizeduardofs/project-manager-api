import { SetMetadata } from '@nestjs/common';
import { DemoUser } from '../types/authenticated-request.js';

export const ROLES_KEY: string = 'roles';
export const Roles = (...roles: DemoUser['role'][]) =>
  SetMetadata(ROLES_KEY, roles);
