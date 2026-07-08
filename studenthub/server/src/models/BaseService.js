export class BaseService {
  constructor(prisma) {
    this.prisma = prisma;
  }

  // Common methods (Abstraction)
  async findById(id) {
    throw new Error('Method must be implemented');
  }
}