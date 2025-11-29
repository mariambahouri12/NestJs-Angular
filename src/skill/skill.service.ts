// src/skill/skill.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Skill, SkillDocument } from './schemas/skill.schema';
import { CreateSkillDto } from './dto/create-skill.dto';
import { UpdateSkillDto } from './dto/update-skill.dto';

@Injectable()
export class SkillService {
  constructor(
    @InjectModel(Skill.name) private skillModel: Model<SkillDocument>,
  ) {}

  async create(createSkillDto: CreateSkillDto): Promise<Skill> {
    const createdSkill = new this.skillModel(createSkillDto);
    return createdSkill.save();
  }

  async findAll(): Promise<Skill[]> {
    return this.skillModel.find().exec();
  }

  async findOne(id: string): Promise<Skill> {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException(`Invalid Skill ID: ${id}`);
    }

    const skill = await this.skillModel.findById(id).exec();
    if (!skill) {
      throw new NotFoundException(`Skill with ID ${id} not found`);
    }
    return skill;
  }

  async findByIds(ids: string[]): Promise<Skill[]> {
    const objectIds = ids.map(id => new Types.ObjectId(id));
    return this.skillModel.find({ _id: { $in: objectIds } }).exec();
  }

  async update(id: string, updateSkillDto: UpdateSkillDto): Promise<Skill> {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException(`Invalid Skill ID: ${id}`);
    }

    const updatedSkill = await this.skillModel
      .findByIdAndUpdate(id, updateSkillDto, { new: true })
      .exec();
    
    if (!updatedSkill) {
      throw new NotFoundException(`Skill with ID ${id} not found`);
    }
    
    return updatedSkill;
  }

  async remove(id: string): Promise<void> {
    if (!Types.ObjectId.isValid(id)) {
      throw new NotFoundException(`Invalid Skill ID: ${id}`);
    }

    const result = await this.skillModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Skill with ID ${id} not found`);
    }
  }

  async addCvToSkill(skillId: string, cvId: string): Promise<void> {
    if (!Types.ObjectId.isValid(skillId) || !Types.ObjectId.isValid(cvId)) {
      throw new NotFoundException('Invalid Skill ID or CV ID');
    }

    await this.skillModel.findByIdAndUpdate(
      skillId,
      { $addToSet: { cvIds: new Types.ObjectId(cvId) } }
    ).exec();
  }
}