import { AuthenticatedUser } from '../auth/roles.guard';

declare module 'express-serve-static-core' {
  interface Request {
    user?: AuthenticatedUser;
  }
}
