import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { FindUserByEmailDto } from '../users/dto/find-user-by-email.dto';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RpcException } from '@nestjs/microservices';

@Injectable()
export class AuthService {
  constructor(private readonly usersService: UsersService) {}

  async register(dto: RegisterDto) {
    const findDto: FindUserByEmailDto = { email: dto.email };
    const existing = await this.usersService.findByEmail(findDto);

    if (existing) {
      throw new RpcException({
        code: "INVALID_CREDENTIALS",
        message: "User already exists"
      });
    }

    const createDto: CreateUserDto = {
      email: dto.email,
      username: dto.username,
      password: dto.password,
    };

    const user = await this.usersService.create(createDto);

    return {
      id: user.id,
      email: user.email,
      username: user.username,
    };
  }

  async login(dto: LoginDto) {

    const findDto: FindUserByEmailDto = { email: dto.email };
    const user = await this.usersService.findByEmail(findDto);

    if (!user) {
      throw new RpcException({
        code: 'INVALID_CREDENTIALS',
        message: 'User not found',
      });
    }

    if (user.password_hash !== dto.password) {
      throw new RpcException({
        code: 'INVALID_CREDENTIALS',
        message: 'Invalid password',
      });
    }

    return {
      userId: user.id,
      email: user.email,
      username: user.username,
      message: 'LOGIN_OK_NO_JWT_YET',
    };
  }

  async refresh(dto: any) {
    // TODO:
    // - validar refresh token
    // - rotar sesión
    // - emitir nuevo access token
    return {
      accessToken: 'NEW_ACCESS_TOKEN',
    };
  }

  async logout(sessionId: string) {
    // TODO:
    // - revocar sesión
    return { success: true };
  }
}
