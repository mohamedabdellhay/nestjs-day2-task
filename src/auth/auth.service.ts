import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateUserDto } from 'src/dto/create-user.dto';
import { LogInDto } from 'src/dto/log-in.dto';
import { FullUserResponseDto, ResponseUser } from 'src/dto/response-user.dto';
import { User } from 'src/schemas/user.schema';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}

  async login(body: LogInDto): Promise<FullUserResponseDto> {
    const user = await User.findOne({ email: body.email });
    if (!user) throw new NotFoundException('User not found');

    const isValidPassword = await bcrypt.compare(body.password, user.password);
    if (!isValidPassword) throw new BadRequestException('Invalid Credentials');

    return {
      status: 'success',
      message: 'login',
      token: await this.jwtService.signAsync({
        id: user._id,
        email: user.email,
        role: user.role,
      }),
    };
  }

  async register(body: CreateUserDto): Promise<FullUserResponseDto> {
    const existingUser = await User.findOne({ email: body.email });
    if (existingUser) {
      throw new BadRequestException('User already exists');
    }

    const hashedPassword = await bcrypt.hash(body.password, 10);

    body.password = hashedPassword;

    const user = await User.create(body);

    const userWithoutPassword: ResponseUser = {
      id: `${user._id}`,
      name: user.name,
      email: user.email,
      age: user.age,
      role: user.role,
    };

    return {
      status: 'success',
      message: 'User created successfully',
      token: await this.jwtService.signAsync({
        id: user._id,
        email: user.email,
        role: user.role,
      }),
      data: userWithoutPassword,
    };
  }
}
