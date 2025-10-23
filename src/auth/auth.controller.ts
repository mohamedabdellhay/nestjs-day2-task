import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from 'src/dto/create-user.dto';
import { FullUserResponseDto } from 'src/dto/response-user.dto';
import { LogInDto } from 'src/dto/log-in.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  async login(@Body() body: LogInDto) {
    if (!body || !body.password || !body.email) {
      throw new BadRequestException('Missing required fields');
    }

    return await this.authService.login(body);
  }

  @HttpCode(HttpStatus.CREATED)
  @Post('register')
  async register(@Body() body: CreateUserDto): Promise<FullUserResponseDto> {
    if (!body || !body.password || !body.email || !body.name) {
      throw new BadRequestException('Missing required fields');
    }

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(body.email))
      throw new BadRequestException('Invalid email format');

    if (body.password.length < 6)
      throw new BadRequestException('Password must be at least 6 characters');

    return await this.authService.register(body);
  }
}
