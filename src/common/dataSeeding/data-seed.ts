import { AppDataSource } from '../database/data-source';
import { userEntity } from '../../Entities/user.entity';
import { cartEntity } from  '../../Entities/cart.entity'
import { OrderEntity } from '../../Entities/order.entity';
import { faker } from '@faker-js/faker';
import bcrypt from 'bcrypt'

async function seed() {
  await AppDataSource.initialize();

  const userRepo = AppDataSource.getRepository(userEntity);
  const cartRepo = AppDataSource.getRepository(cartEntity);
  const orderRepo = AppDataSource.getRepository(OrderEntity);

  console.log('🌱 Seeding started...');

  const existingAdmin = await userRepo.findOne({
  where: { email: process.env.ADMIN_EMAIL },
});

if (!existingAdmin) {
  const admin = userRepo.create({
    firstName: 'Admin',
    lastName: 'User',
    gender: 'male',
    role: 'admin',
    email: process.env.ADMIN_EMAIL,
    phoneNumber: '8310965388',
    password: process.env.ADMIN_PASSWORD,
  });

  await userRepo.save(admin);
  console.log('✅ Admin created');
} else {
  console.log('⚠️ Admin already exists');
}

  // 🧑 Create Users
  const users: userEntity[] = [];

  for (let i = 0; i < 20; i++) {
    const user = userRepo.create({
      firstName: faker.person.firstName(),
      lastName: faker.person.lastName(),
      gender: faker.person.sex(),
      role: 'user',
      email: faker.internet.email(),
      phoneNumber: faker.phone.number(),
      password: await bcrypt.hash('Password@123',10)
    });

    const savedUser = await userRepo.save(user);
    users.push(savedUser);
  }

  // 🛒 Create Cart for each user
  for (const user of users) {
    const items = [
      {
        productId: faker.string.uuid(),
        productName: faker.commerce.productName(),
        price: Number(faker.commerce.price()),
        quantity: faker.number.int({ min: 1, max: 3 }),
      },
      {
        productId: faker.string.uuid(),
        productName: faker.commerce.productName(),
        price: Number(faker.commerce.price()),
        quantity: faker.number.int({ min: 1, max: 2 }),
      },
    ];

    const totalPrice = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    const cart = cartRepo.create({
      items,
      totalPrice,
      user,
    });

    await cartRepo.save(cart);
  }

  //  Create Orders for each user
  for (const user of users) {
    const items = [
      {
        productId: faker.string.uuid(),
        productName: faker.commerce.productName(),
        price: Number(faker.commerce.price()),
        quantity: faker.number.int({ min: 1, max: 3 }),
      },
    ];

    const totalAmount = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    const order = orderRepo.create({
      items,
      totalAmount,
      status: 'pending',
      user,
    });

    await orderRepo.save(order);
  }

  console.log('Seeding completed!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});