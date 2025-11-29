// src/skill/dto/create-skill.dto.ts
import { IsString, IsNotEmpty, MinLength } from 'class-validator';

export class CreateSkillDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  designation: string;
}