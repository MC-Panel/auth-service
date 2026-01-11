import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { envs } from '../config/envs';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  private readonly logger = new Logger('PrismaService');

  constructor() {
    const adapter = new PrismaPg({
      connectionString: envs.databaseUrl,
    });

    super({ adapter });
  }

  async onModuleInit() {
    this.logger.log('Connected to database');
  }

  async onModuleDestroy() {
    this.logger.log('Disconnected from database');
    await this.$disconnect();
  }
}
