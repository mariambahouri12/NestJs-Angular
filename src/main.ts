import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();


//C’est le fichier qui lance réellement ton serveur Nest.
//Utilise NestFactory pour créer une instance de l’application Nest
// Charge le module principal : AppModule.
// Lance le serveur sur un port (souvent 3000).
// Démarre toute l’application.