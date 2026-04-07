import {Column,Entity,PrimaryGeneratedColumn,OneToMany,} from 'typeorm';
import { OrderEntity } from './order.entity';
import { cartEntity} from './cart.entity';

@Entity()
export class userEntity {
  @PrimaryGeneratedColumn('uuid')
  id:string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  gender: string;

  @Column({ default: 'user' })
  role: string;

  @Column({ unique: true })
  email: string;

  @Column()
  phoneNumber: string;

  @Column()
  password: string;

  @OneToMany(() => OrderEntity, (order) => order.user)
  orders: OrderEntity[];

  @OneToMany(() => cartEntity, (cart) => cart.user)
  carts: cartEntity[];

}