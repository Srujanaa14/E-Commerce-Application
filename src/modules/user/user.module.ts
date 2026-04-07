import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { userEntity } from '../../Entities/user.entity';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import * as dotenv from 'dotenv'
import { JwtStrategy } from 'src/common/Guards/jwt.strategy';

dotenv.config()
@Module({
  imports: [
    TypeOrmModule.forFeature([userEntity]),

    ConfigModule,

    JwtModule.registerAsync({
      
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '1h' },
      }),
    }),
  ], 
  providers: [UserService,JwtStrategy],
  controllers: [UserController],
  exports: [UserService], // ✅ optional but recommended
})
export class UserModule {}