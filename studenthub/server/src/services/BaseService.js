import { PrismaClient } from '../generated/prisma/index.js';

export class BaseService {
  constructor() {
    this.prisma = new PrismaClient();
  }

  async disconnect() {
    await this.prisma.$disconnect();
  }
}