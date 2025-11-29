// src/todo/dto/owner.dto.ts
import { IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';
import { ValidationMessages } from '../constants/validation-messages';

export class OwnerDto {
  @IsNotEmpty({ message: ValidationMessages.owner.name.required() })
  name: string;

  @IsNotEmpty({ message: ValidationMessages.owner.age.required() })
  @Type(() => Number)
  age: number;
}