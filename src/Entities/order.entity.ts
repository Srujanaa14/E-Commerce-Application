import {Column,Entity,ManyToOne,PrimaryGeneratedColumn} from 'typeorm';
import {OrderItemDto} from '.././common/Dto/order.dto'
import {userEntity} from './user.entity'

@Entity()
export class OrderEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column('jsonb')
  items: {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
  }[];

  @Column('decimal')
  totalAmount:number;

  @Column({ default: 'pending' })
  status: string;

  @ManyToOne(() => userEntity, (user) => user.orders)
  user: userEntity;
}