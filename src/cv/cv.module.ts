// src/cv/cv.module.ts
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { CvService } from './cv.service';
import { CvController } from './cv.controller';
import { Cv, CvSchema } from './schemas/cv.schema';
import { User, UserSchema } from '../user/schemas/user.schema';
import { Skill, SkillSchema } from '../skill/schemas/skill.schema';
import { UserModule } from '../user/user.module';
import { SkillModule } from '../skill/skill.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Cv.name, schema: CvSchema },
      { name: User.name, schema: UserSchema },
      { name: Skill.name, schema: SkillSchema },
    ]),
    UserModule,
    SkillModule,
  ],
  controllers: [CvController],
  providers: [CvService],
  exports: [CvService],
})
export class CvModule {}