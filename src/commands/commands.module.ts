// src/commands/commands.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SeedService } from './seed.service';
import { UserModule } from '../user/user.module';
import { SkillModule } from '../skill/skill.module';
import { CvModule } from '../cv/cv.module';
import { User, UserSchema } from '../user/schemas/user.schema';
import { Skill, SkillSchema } from '../skill/schemas/skill.schema';
import { Cv, CvSchema } from '../cv/schemas/cv.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: User.name, schema: UserSchema },
      { name: Skill.name, schema: SkillSchema },
      { name: Cv.name, schema: CvSchema },
    ]),
    UserModule,
    SkillModule,
    CvModule,
  ],
  providers: [SeedService],
  exports: [SeedService],
})
export class CommandsModule {}