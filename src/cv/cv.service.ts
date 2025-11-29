// src/cv/cv.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Cv, CvDocument } from './schemas/cv.schema';
import { UserService } from '../user/user.service';
import { SkillService } from '../skill/skill.service';
import { CreateCvDto } from './dto/create-cv.dto';
import { UpdateCvDto } from './dto/update-cv.dto';

@Injectable()
export class CvService {
  constructor(
    @InjectModel(Cv.name) private cvModel: Model<CvDocument>,
    private readonly userService: UserService,
    private readonly skillService: SkillService,
  ) {}

  async create(createCvDto: CreateCvDto): Promise<Cv> {
    // Vérifier que l'utilisateur existe
    await this.userService.findOne(createCvDto.userId);
    
    // Vérifier que les compétences existent
    if (createCvDto.skillIds && createCvDto.skillIds.length > 0) {
      await Promise.all(
        createCvDto.skillIds.map(skillId => this.skillService.findOne(skillId))
      );
    }

    const cvData = {
      ...createCvDto,
      user: new Types.ObjectId(createCvDto.userId),
      skills: createCvDto.skillIds ? createCvDto.skillIds.map(id => new Types.ObjectId(id)) : [],
    };

    const createdCv = new this.cvModel(cvData);
    const savedCv = await createdCv.save();

    // Retourner le CV avec les données peuplées
    return this.findOne(savedCv._id.toString());
  }

  async findAll(): Promise<Cv[]> {
    return this.cvModel
      .find()
      .populate('user', 'username email')
      .populate('skills', 'designation')
      .exec();
  }

  async findOne(id: string): Promise<Cv> {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException(`Invalid CV ID: ${id}`);
    }

    const cv = await this.cvModel
      .findById(id)
      .populate('user', 'username email')
      .populate('skills', 'designation')
      .exec();
    
    if (!cv) {
      throw new NotFoundException(`CV with ID ${id} not found`);
    }
    return cv;
  }

  async findByUser(userId: string): Promise<Cv[]> {
    if (!Types.ObjectId.isValid(userId)) {
      throw new NotFoundException(`Invalid User ID: ${userId}`);
    }

    return this.cvModel
      .find({ user: new Types.ObjectId(userId) })
      .populate('user', 'username email')
      .populate('skills', 'designation')
      .exec();
  }

  async update(id: string, updateCvDto: UpdateCvDto): Promise<Cv> {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException(`Invalid CV ID: ${id}`);
    }

    const updateData: any = { ...updateCvDto };
    
    // Mise à jour de l'utilisateur si fourni
    if (updateCvDto.userId !== undefined) {
      updateData.user = new Types.ObjectId(updateCvDto.userId);
    }
    
    // Mise à jour des compétences si fournies
    if (updateCvDto.skillIds !== undefined) {
      updateData.skills = updateCvDto.skillIds.map(id => new Types.ObjectId(id));
    }

    const updatedCv = await this.cvModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .populate('user', 'username email')
      .populate('skills', 'designation')
      .exec();

    if (!updatedCv) {
      throw new NotFoundException(`CV with ID ${id} not found`);
    }
    
    return updatedCv;
  }

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException(`Invalid CV ID: ${id}`);
    }

    const result = await this.cvModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`CV with ID ${id} not found`);
    }
  }

  // NOUVEAU : Recherche de CVs par compétence
  async findBySkill(skillId: string): Promise<Cv[]> {
    if (!Types.ObjectId.isValid(skillId)) {
      throw new NotFoundException(`Invalid Skill ID: ${skillId}`);
    }

    return this.cvModel
      .find({ skills: new Types.ObjectId(skillId) })
      .populate('user', 'username email')
      .populate('skills', 'designation')
      .exec();
  }

  // NOUVEAU : Recherche avancée
  async searchCvs(query: string): Promise<Cv[]> {
    return this.cvModel
      .find({
        $or: [
          { name: { $regex: query, $options: 'i' } },
          { firstname: { $regex: query, $options: 'i' } },
          { job: { $regex: query, $options: 'i' } },
        ]
      })
      .populate('user', 'username email')
      .populate('skills', 'designation')
      .exec();
  }
}