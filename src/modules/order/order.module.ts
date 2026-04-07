import { Module } from '@nestjs/common';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import {JwtAuthGuard} from '../../common/Guards/jwt.guard'
import {OrderEntity} from '../../Entities/order.entity'
import {TypeOrmModule} from '@nestjs/typeorm'

@Module({
    imports: [TypeOrmModule.forFeature([OrderEntity])],
  providers: [OrderService,],
  controllers: [OrderController]
})
export class OrderModule {}
