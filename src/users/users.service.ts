import {
  Injectable,
  Logger,
} from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { PrismaService } from '../prisma/prisma.service';
import { FindUserByEmailDto } from './dto/find-user-by-email.dto';

@Injectable()
export class UsersService {
  private readonly logger: Logger = new Logger('AuthService');

  constructor(private readonly prisma: PrismaService) {}

  create(dto: CreateUserDto) {
    return this.prisma.users.create({
      data: {
        email: dto.email,
        username: dto.username,
        password_hash: dto.password,
      },
    });
  }

  findByEmail(dto: FindUserByEmailDto) {
    return this.prisma.users.findUnique({
      where: { email: dto.email },
    });
  }

  findAll() {
    return this.prisma.users.findMany();
  }

  findOne(id: number) {
    return `This action returns a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
