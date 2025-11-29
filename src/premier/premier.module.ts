import { Module } from '@nestjs/common';
import { PremierController } from './premier.controller';

@Module({
  controllers: [PremierController]
})
export class PremierModule {}


// export permet de rendre cette classe accessible depuis d’autres fichiers.
// Sans export, tu ne pourrais pas importer PremierModule dans AppModule ou ailleurs.