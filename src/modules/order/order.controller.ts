import { Controller, Post, Get, Body, Request, UseGuards } from '@nestjs/common';
import { OrderService } from './order.service';
import { CreateOrderDto } from '../../common/Dto/item-Dto';
import { JwtAuthGuard } from '../../common/Guards/jwt.guard';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth('access-token')
@UseGuards(JwtAuthGuard)
@Controller('order')
@UseGuards(JwtAuthGuard)  // protect all routes
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post('create')
  async createOrder(
    @Request() req,
    @Body() dto: CreateOrderDto,
  ) {
    return this.orderService.createOrder(req.user, dto);
  }

  @Get()
  async getOrders(@Request() req) {
    return this.orderService.getOrders(req.user);
  }
}
