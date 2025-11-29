// src/app.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CvModule } from './cv/cv.module';
import { UserModule } from './user/user.module';
import { SkillModule } from './skill/skill.module';
import { TodoModule } from './todo/todo.module';
import { CommandsModule } from './commands/commands.module';

@Module({
  imports: [
    // ✅ JUSTE CETTE LIGNE À AJOUTER
    MongooseModule.forRoot('mongodb://localhost:27017/cvmanager'),
    
    CvModule,
    UserModule, 
    SkillModule,
    TodoModule,
    CommandsModule,
  ],
})
export class AppModule {}