import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.RMQ,
      options: {
        urls: ['amqp://meu_usuario:minha_senha@rabbitmq:5672'],
        queue: 'games_queue',
        queueOptions: {
          durable: true,
        },
      },
    },
  );

  await app.listen().then(() => {
    console.log(`Games Microservice is listening on port ${process.env.PORT}`);
  });
}

bootstrap();
