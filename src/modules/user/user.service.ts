import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { userEntity } from '../../Entities/user.entity';
import { UserDto } from '../../common/Dto/user.dto';
import { logindto } from '../../common/Dto/login-dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(userEntity)
    private readonly userRepo: Repository<userEntity>,
    private readonly jwtService: JwtService,
  ) {}

  async findByEmail(email: string) {
    return this.userRepo.findOne({ where: { email } });
  }

  async register(body: UserDto) {
    const existing = await this.findByEmail(body.email);
    if (existing) {
      throw new BadRequestException('User already exists');
    }

    const hashpwd = await bcrypt.hash(body.password, 10);
    const newUser = this.userRepo.create({ ...body, password: hashpwd });
    return this.userRepo.save(newUser); // interceptor hides password
  }

  async login(body: logindto) {
    const user = await this.findByEmail(body.email);
    if (!user) {
      throw new BadRequestException('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(body.password, user.password);
    if (!isMatch) {
      throw new BadRequestException('Invalid credentials');
    }

    const token = this.jwtService.sign({
      sub: user.id,
      email: user.email,
      role: user.role,
    });

    return {
      message: 'Login successful',
      user,           // interceptor hides password
      access_token: token, // interceptor hides token
    };
  }

  async fetchdetail(id: string) {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) throw new BadRequestException('User not found');
    return user; // interceptor hides password
  }
}