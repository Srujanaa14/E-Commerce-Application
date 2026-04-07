import {Controller,Get,Post,Delete,Body,Param,Request,UseGuards} from '@nestjs/common';
import { CartService } from './cart.service';
import { AddToCartDto } from '../../common/Dto/addToCart.dto'
import { JwtAuthGuard } from '../../common/Guards/jwt.guard';

@Controller('cart')
@UseGuards(JwtAuthGuard) // protect all routes
export class CartController {
  constructor(private readonly cartService: CartService) {}

  // GET /cart
  @Get()
  async getCart(@Request() req) {
    return this.cartService.getCart(req.user);
  }

  // POST /cart/add
  @Post('add')
  async addToCart(
    @Request() req,
    @Body() dto: AddToCartDto,
  ) {
    return this.cartService.addToCart(req.user, dto);
  }

  // DELETE /cart/remove/:productId ex:cart/remove/61
  @Delete('remove/:productId')
  async removeItem(
    @Request() req,
    @Param('productId') productId: string,
  ) {
    return this.cartService.removeItem(req.user, productId);
  }

  // DELETE /cart/clear
  @Delete('clear')
  async clearCart(@Request() req) {
    return this.cartService.clearCart(req.user);
  }
}