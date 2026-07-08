import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { BaseService } from './BaseService.js';

const JWT_SECRET = process.env.JWT_SECRET || 'studenthub-secret-key-2026';

export class AuthService extends BaseService {
  async register(userData) {
    const { fullName, username, email, password, role = 'ADMIN' } = userData;

    const existing = await this.prisma.person.findFirst({
      where: { OR: [{ email }, { /* username not on Person yet */ }] }
    });

    if (existing) throw new Error('User already exists');

    const hashedPassword = await bcrypt.hash(password, 10);

    const person = await this.prisma.person.create({
      data: {
        fullName,
        email,
        password: hashedPassword,
        role
      }
    });

    const { password: _, ...safeUser } = person;
    return safeUser;
  }

  async login(email, password) {
    const person = await this.prisma.person.findUnique({ where: { email } });
    if (!person) throw new Error('Invalid credentials');

    const isValid = await bcrypt.compare(password, person.password);
    if (!isValid) throw new Error('Invalid credentials');

    const token = jwt.sign(
      { id: person.id, email: person.email, role: person.role },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    const { password: _, ...safeUser } = person;
    return { user: safeUser, token };
  }
}