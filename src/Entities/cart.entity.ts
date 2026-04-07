import {Column,Entity,ManyToOne,PrimaryGeneratedColumn,} from 'typeorm';
import { userEntity } from './user.entity';

@Entity()
export class cartEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('jsonb')
 items:{
  productId: string;
  productName: string;
  price: number;
  quantity: number;
}[];

  @Column('decimal')
  totalPrice: number;

  @ManyToOne(() => userEntity, (user) => user.carts)
  user: userEntity;
}