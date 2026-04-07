import { Module } from '@nestjs/common';
import { CartController } from './cart.controller';
import { CartService } from './cart.service';
import {TypeOrmModule} from '@nestjs/typeorm'
import {cartEntity} from '../../Entities/cart.entity'

@Module({
  imports: [TypeOrmModule.forFeature([cartEntity])],
  controllers: [CartController],
  providers: [CartService],
   exports: [CartService]
})
export class CartModule {}
