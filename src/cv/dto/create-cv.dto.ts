// src/cv/dto/create-cv.dto.ts
import { IsString, IsNumber, IsNotEmpty, Min, MinLength, IsArray, IsOptional } from 'class-validator';

export class CreateCvDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  name: string;

  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  firstname: string;

  @IsNumber()
  @Min(18)
  age: number;

  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  cin: string;

  @IsString()
  @IsNotEmpty()
  job: string;

  @IsString()
  @IsNotEmpty()
  path: string;

  @IsString()
  @IsNotEmpty()
  userId: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  skillIds?: string[];
}