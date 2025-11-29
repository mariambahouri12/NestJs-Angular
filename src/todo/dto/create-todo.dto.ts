// src/todo/dto/create-todo.dto.ts
import { IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { TodoStatus } from '../todo.model';
import { ValidateName, ValidateDescription, ValidateStatus, ValidatePriority, ValidateOwner } from '../constants/custom-validators';
import { OwnerDto } from './owner.dto';

export class CreateTodoDto {
  @ValidateName()
  name: string;

  @ValidateDescription()
  description: string;

  @IsOptional()
  @ValidateStatus()
  status?: TodoStatus;

  @IsOptional()
  @ValidatePriority()
  @Type(() => Number)
  priority?: number;

  @ValidateOwner()
  owner: OwnerDto;
}