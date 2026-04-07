import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { cartEntity } from '../../Entities/cart.entity'
import { userEntity } from '../../Entities/user.entity'
import { AddToCartDto } from '../../common/Dto/addToCart.dto';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(cartEntity)
    private readonly cartRepo: Repository<cartEntity>,
  ) {}

  // get cart or create one if not exists
  async getCart(user: userEntity): Promise<cartEntity> {
    let cart = await this.cartRepo.findOne({
      where: { user: { id: user.id } },
    });

    if (!cart) {
      cart = this.cartRepo.create({
        user,
        items: [],
        totalPrice: 0,
      });
      await this.cartRepo.save(cart);
    }

    return cart;
  }

  // add items to cart
  async addToCart(user: userEntity, dto: AddToCartDto): Promise<cartEntity> {
    const cart = await this.getCart(user);

    for (const newItem of dto.items) {
      const existing = cart.items.find(
        (i) => i.productId === newItem.productId,
      );

      if (existing) {
        existing.quantity += newItem.quantity; // increase quantity if exists
      } else {
        cart.items.push(newItem); // add new item
      }
    }

    cart.totalPrice = this.calculateTotal(cart.items);
    return this.cartRepo.save(cart);
  }

  // remove single item from cart
  async removeItem(user: userEntity, productId: string): Promise<cartEntity> {
    const cart = await this.getCart(user);

    const itemExists = cart.items.find((i) => i.productId === productId);
    if (!itemExists) throw new NotFoundException('Item not found in cart');

    cart.items = cart.items.filter((i) => i.productId !== productId);
    cart.totalPrice = this.calculateTotal(cart.items);
    return this.cartRepo.save(cart);
  }

  // clear entire cart
  async clearCart(user: userEntity): Promise<{ message: string }> {
    const cart = await this.getCart(user);
    cart.items = [];
    cart.totalPrice = 0;
    await this.cartRepo.save(cart);
    return { message: 'Cart cleared successfully' };
  }

  // calculate total price
  private calculateTotal(items: any[]): number {
    return items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );
  }
}