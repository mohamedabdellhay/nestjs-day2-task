import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';
import { Reflector } from '@nestjs/core';

interface AuthenticatedUser {
  id: string;
  email: string;
  role: string;
  [key: string]: any;
}

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();

    const user = this.getAuthenticatedUser(request);

    const requiredRoles = this.reflector.getAllAndOverride<string[]>('roles', [
      context.getHandler(),
      context.getClass(),
    ]);

    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    this.validateUserRole(user.role, requiredRoles);

    return true;
  }

  private getAuthenticatedUser(request: Request): AuthenticatedUser {
    const user = request?.user as AuthenticatedUser | undefined; // @ESLint-disable-line

    if (!user) {
      throw new UnauthorizedException('User not authenticated');
    }

    if (!user.role) {
      throw new UnauthorizedException('User role not found');
    }

    return user;
  }

  private validateUserRole(userRole: string, requiredRoles: string[]): void {
    if (!requiredRoles.includes(userRole)) {
      throw new ForbiddenException(
        `Required roles: ${requiredRoles.join(', ')}. Your role: ${userRole}`,
      );
    }
  }
}
