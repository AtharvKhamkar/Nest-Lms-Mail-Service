import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Transport } from '@nestjs/microservices';
import { QueueName } from './common/constants';

async function bootstrap() {  
  const app = await NestFactory.createMicroservice(AppModule, {
    transport: Transport.RMQ,
    options: {
      urls: [process.env.RABBITMQ_URL],
      queue: QueueName.MAIL,
      noAck: false,
      queueOptions: { 
        durable: true,
      },
    },
  });

  await app.listen();
}
bootstrap();
