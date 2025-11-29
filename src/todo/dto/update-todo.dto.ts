// src/todo/dto/update-todo.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { IsOptional } from 'class-validator';
import { ValidateOwner } from '../constants/custom-validators';
import { CreateTodoDto } from './create-todo.dto';
import { OwnerDto } from './owner.dto';

export class UpdateTodoDto extends PartialType(CreateTodoDto) {
  @IsOptional()
  @ValidateOwner()
  owner?: OwnerDto;
}