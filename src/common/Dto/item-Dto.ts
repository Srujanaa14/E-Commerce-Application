import { IsArray, IsOptional, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { OrderItemDto } from './order.dto';

export class CreateOrderDto {
  @IsArray()
  @IsOptional()
  @ValidateNested({ each: true })  // validate each item in array
  @Type(() => OrderItemDto)        // tell class-transformer the type
  items:OrderItemDto[];
}