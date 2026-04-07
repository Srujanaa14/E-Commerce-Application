import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { MessageInterceptor } from './common/Interceptors/message-interceptor';
import { responseInterceptor } from './common/Interceptors/response-interceptor';
import { AllExceptionFilter } from './common/filters/exceptionFilter';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //  Global Pipes for DTO validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,  // remove unknown fields
      transform: true,  // convert payload types automatically
    }),
  );

  //  Global Interceptors
  app.useGlobalInterceptors(
    new MessageInterceptor(),
    new responseInterceptor(),
  );

  //  Global Exception Filter
  app.useGlobalFilters(new AllExceptionFilter());

  //  Swagger setup
  const config = new DocumentBuilder()
    .setTitle('E-Commerce API')
    .setDescription('API documentation for E-Commerce App')
    .setVersion('1.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        name: 'Authorization',
        in: 'header',
      },
      'access-token', // must match @ApiBearerAuth('access-token')
    )
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  //  Start server
  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`🚀 App running on http://localhost:${port}`);
  console.log(`📄 Swagger docs: http://localhost:${port}/api/docs`);
}

bootstrap();