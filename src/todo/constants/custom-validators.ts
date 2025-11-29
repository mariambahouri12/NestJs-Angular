// src/todo/constants/custom-validators.ts
import { applyDecorators } from '@nestjs/common';
import { IsString, MinLength, MaxLength, IsEnum, IsNumber, Min, Max, ValidateNested, IsObject, IsNotEmpty } from 'class-validator';
import { Type } from 'class-transformer';
import { ValidationMessages } from './validation-messages';
import { TodoStatus } from '../todo.model';
import { OwnerDto } from '../dto/owner.dto';

// Décorateur pour la validation du nom
export function ValidateName() {
  return applyDecorators(
    IsString({ message: ValidationMessages.name.isString() }),
    MinLength(3, { message: ValidationMessages.name.minLength() }),
    MaxLength(15, { message: ValidationMessages.name.maxLength() }),
    IsNotEmpty({ message: ValidationMessages.name.required() })
  );
}

// Décorateur pour la validation de la description
export function ValidateDescription() {
  return applyDecorators(
    IsString({ message: ValidationMessages.description.isString() }),
    MinLength(10, { message: ValidationMessages.description.minLength() }),
    IsNotEmpty({ message: ValidationMessages.description.required() })
  );
}

// Décorateur pour le statut
export function ValidateStatus() {
  return applyDecorators(
    IsEnum(TodoStatus, { message: ValidationMessages.status.isEnum() })
  );
}

// Décorateur pour la validation de la priorité
export function ValidatePriority() {
  return applyDecorators(
    IsNumber({}, { message: ValidationMessages.priority.isNumber() }),
    Min(1, { message: ValidationMessages.priority.min() }),
    Max(5, { message: ValidationMessages.priority.max() })
  );
}

// Décorateur pour la validation complète de l'owner
export function ValidateOwner() {
  return applyDecorators(
    IsObject({ message: ValidationMessages.owner.required() }),
    ValidateNested(),
    Type(() => OwnerDto)
  );
}