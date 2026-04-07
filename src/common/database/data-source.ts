import { DataSource } from 'typeorm';
import * as dotenv from 'dotenv';
import { config } from 'dotenv';
import {userEntity} from '../../Entities/user.entity'
import {cartEntity} from '../../Entities/cart.entity'
import {OrderEntity} from '../../Entities/order.entity'

dotenv.config()
export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username:process.env.DB_USER,
  password:process.env.DB_PASSWORD,
  database:process.env.DB_NAME,

  entities: [userEntity, cartEntity, OrderEntity],
  migrations: ['src/common/database/migrations/*.ts'],

  synchronize: false, 
});