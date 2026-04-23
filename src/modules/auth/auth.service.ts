import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, FindOptionsWhere } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { User } from '../../entities/user.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const where: FindOptionsWhere<User> = { email: registerDto.email } as FindOptionsWhere<User>;
    const existingUser = await this.userRepository.findOne({ where });
    if (existingUser) {
      throw new ConflictException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(registerDto.password, 10);
    const user = this.userRepository.create({
      ...registerDto,
      password: hashedPassword,
    });
    await this.userRepository.save(user);

    const token = this.generateToken(user);
    const { password: _, ...result } = user as any;
    return { user: result, ...token };
  }

  async login(loginDto: LoginDto) {
    const where: FindOptionsWhere<User> = { email: loginDto.email } as FindOptionsWhere<User>;
    const user = await this.userRepository.findOne({ where });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    user.lastLoginAt = new Date();
    await this.userRepository.save(user);

    const token = this.generateToken(user);
    const { password: _, ...result } = user as any;
    return { user: result, ...token };
  }

  private generateToken(user: User) {
    const payload = { sub: user.id, email: user.email, role: user.role };
    const accessToken = this.jwtService.sign(payload);
    return { accessToken };
  }

  async validateUser(userId: string): Promise<User | null> {
    const where: FindOptionsWhere<User> = { id: userId } as FindOptionsWhere<User>;
    return this.userRepository.findOne({ where });
  }
}
