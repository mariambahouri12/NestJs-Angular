// src/commands/seed.command.ts
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { SeedService } from './seed.service';

async function bootstrap() {
  console.log('🌱 Initialisation du seed...');
  
  // Créer l'application standalone
  const app = await NestFactory.createApplicationContext(AppModule);
  
  // Récupérer le service de seed
  const seedService = app.get(SeedService);
  
  try {
    // Option: Nettoyer la base d'abord
    // await seedService.clearDatabase();
    
    // Exécuter le seed
    await seedService.seedDatabase();
    
  } catch (error) {
    console.error('💥 Erreur critique:', error);
    process.exit(1);
  } finally {
    // Fermer l'application
    await app.close();
    console.log('👋 Application standalone fermée');
    process.exit(0);
  }
}

bootstrap();