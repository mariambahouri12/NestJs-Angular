// src/commands/seed.service.ts
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from '../user/schemas/user.schema';
import { Skill } from '../skill/schemas/skill.schema';
import { Cv } from '../cv/schemas/cv.schema';
import { UserSeeder } from './seeders/user.seeder';
import { SkillSeeder } from './seeders/skill.seeder';
import { CvSeeder } from './seeders/cv.seeder';

@Injectable()
export class SeedService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    @InjectModel(Skill.name) private skillModel: Model<Skill>,
    @InjectModel(Cv.name) private cvModel: Model<Cv>,
  ) {}

  async seedDatabase(): Promise<void> {
    console.log('🚀 Début du seed MongoDB...');
    
    try {
      // Nettoyer la base d'abord
      await this.clearDatabase();

      // 1. Seed des Users
      console.log('📝 Création des utilisateurs...');
      const usersData = UserSeeder.generateUsers(8);
      const users = await this.userModel.insertMany(usersData);
      console.log(`✅ ${users.length} utilisateurs créés`);

      // 2. Seed des Skills
      console.log('💡 Création des compétences...');
      const skillsData = SkillSeeder.generateSkills(12);
      const skills = await this.skillModel.insertMany(skillsData);
      console.log(`✅ ${skills.length} compétences créées`);

      // 3. Seed des CVs
      console.log('📄 Création des CVs...');
      const cvsData = CvSeeder.generateCvs(users, skills, 15);
      const cvs = await this.cvModel.insertMany(cvsData);
      console.log(`✅ ${cvs.length} CVs créés`);

      console.log('🎉 Seed MongoDB terminé avec succès!');
      
    } catch (error) {
      console.error('❌ Erreur lors du seed MongoDB:', error);
      throw error;
    }
  }

  async clearDatabase(): Promise<void> {
    console.log('🧹 Nettoyage de la base MongoDB...');
    await this.userModel.deleteMany({});
    await this.skillModel.deleteMany({});
    await this.cvModel.deleteMany({});
    console.log('✅ Base MongoDB nettoyée');
  }
}