import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { RESOURCE_OWNER_KEY } from './resource-owner.decorator';

@Injectable()
export class ResourceOwnerGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const isOwnerProtected = this.reflector.getAllAndOverride<boolean>(
      RESOURCE_OWNER_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (!isOwnerProtected) return true;

    const req = context.switchToHttp().getRequest();
    const user = req.user;

    if (!user) {
      throw new UnauthorizedException('User not authenticated');
    }

    const resourceId = req.params.id ?? req.body.id;

    if (!resourceId) {
      throw new ForbiddenException(`Resource ID missing from request`);
    }

    // ✅ Ensure owner matches
    if (resourceId !== user.id && user.role !== 'admin') {
      throw new ForbiddenException(`You are not the owner of this resource`);
    }

    return true;
  }
}
