import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OrderEntity } from '../../Entities/order.entity'
import { userEntity } from '../../Entities/user.entity'
import { CreateOrderDto } from '../../common/Dto/item-Dto';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly orderRepo: Repository<OrderEntity>,
  ) {}



  async createOrder(user: userEntity, dto: CreateOrderDto) {
    const totalAmount = dto.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    const order = this.orderRepo.create({
      user,              // server attaches user automatically
      items: dto.items,  // array of items from request body
      totalAmount,       // calculated automatically
      status: 'pending', // default
    });

    return this.orderRepo.save(order);
  }

  async getOrders(user: userEntity) {
    return this.orderRepo.find({
      where: { user: { id: user.id } },
    });
  }
}