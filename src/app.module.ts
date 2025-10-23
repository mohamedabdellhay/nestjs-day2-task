import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { DatabaseService } from './database/database-service/database.service';
import { AuthModule } from './auth/auth.module';
import { ResourceOwnerGuard } from './auth/resource-owner.guard';

@Module({
  imports: [UsersModule, AuthModule],
  controllers: [AppController],
  providers: [AppService, DatabaseService, ResourceOwnerGuard],
})
export class AppModule {}
