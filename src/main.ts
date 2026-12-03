import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  /*
   enableShutdownHooks(): quando o ECS for parar uma task (num deploy, por exemplo), ele manda um sinal SIGTERM.
   Com essa linha, o Nest termina o que está fazendo antes de desligar.
 */
  app.enableShutdownHooks();

  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
