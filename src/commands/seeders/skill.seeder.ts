// src/commands/seeders/skill.seeder.ts
import { randSkill } from '@ngneat/falso';
import { Skill } from '../../skill/entities/skill.entity';
import { v4 as uuidv4 } from 'uuid';

export class SkillSeeder {
  static generateSkills(count: number = 15): Skill[] {
    const skills: Skill[] = [];
    const usedDesignations = new Set<string>();
    
    for (let i = 0; i < count; i++) {
      let designation = randSkill();
      
      // Éviter les doublons
      while (usedDesignations.has(designation)) {
        designation = randSkill();
      }
      usedDesignations.add(designation);
      
      const skill = new Skill(
        uuidv4(),
        designation,
        [] // cvIds vide au début
      );
      skills.push(skill);
    }
    
    return skills;
  }
}