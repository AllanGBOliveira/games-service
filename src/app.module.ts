// app.module.ts (games service)
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';

@Module({
  imports: [
    // Se o serviço 'games' também precisar chamar outros microserviços, configure aqui.
    // Exemplo de cliente para outro serviço (se necessário):
    /*
    ClientsModule.register([
      {
        name: 'ANALYTICS_SERVICE',
        transport: Transport.RMQ,
        options: {
          urls: ['amqp://localhost:5672'],
          queue: 'analytics_queue',
          queueOptions: { durable: false },
        },
      },
    ]),
    */
  ],
  controllers: [AppController],
  providers: [],
})
export class AppModule {}
