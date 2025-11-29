// src/commands/seeders/cv.seeder.ts
import { randFirstName, randLastName, randNumber, randJobTitle, randFilePath, randUuid } from '@ngneat/falso';
import { Cv } from '../../cv/entities/cv.entity';
import { User } from '../../user/entities/user.entity';
import { Skill } from '../../skill/entities/skill.entity';
import { v4 as uuidv4 } from 'uuid';

export class CvSeeder {
  static generateCvs(
    users: User[], 
    skills: Skill[], 
    count: number = 20
  ): Cv[] {
    const cvs: Cv[] = [];
    
    for (let i = 0; i < count; i++) {
      // Sélectionner un utilisateur aléatoire
      const randomUser = users[Math.floor(Math.random() * users.length)];
      
      // Sélectionner 3-6 compétences aléatoires
      const randomSkillsCount = randNumber({ min: 3, max: 6 });
      const randomSkills: Skill[] = [];
      const usedSkillIndexes = new Set<number>();
      
      for (let j = 0; j < randomSkillsCount; j++) {
        let randomIndex;
        do {
          randomIndex = Math.floor(Math.random() * skills.length);
        } while (usedSkillIndexes.has(randomIndex));
        
        usedSkillIndexes.add(randomIndex);
        randomSkills.push(skills[randomIndex]);
      }
      
      const cv = new Cv(
        uuidv4(),
        randLastName(),
        randFirstName(),
        randNumber({ min: 20, max: 60 }),
        `CIN${randNumber({ min: 10000000, max: 99999999 })}`,
        randJobTitle(),
        randFilePath(),
        randomUser,
        randomSkills
      );
      
      cvs.push(cv);
    }
    
    return cvs;
  }
}