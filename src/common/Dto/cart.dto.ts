import { IsString, IsNumber, IsPositive, IsOptional } from 'class-validator';

export class CartItemDto {
  
  @IsOptional()
  @IsString()
  productId:string;

  @IsOptional()
  @IsString()
  productName:string;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  price:number;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  quantity:number;
}