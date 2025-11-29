// src/todo/constants/validation-messages.ts
import { TodoStatus } from '../todo.model';

export const ValidationMessages = {
  // Messages génériques réutilisables
  required: (field: string) => `${field} est obligatoire.`,
  minLength: (field: string, length: number) => `${field} doit contenir au moins ${length} caractères.`,
  maxLength: (field: string, length: number) => `${field} ne peut pas dépasser ${length} caractères.`,
  isString: (field: string) => `${field} doit être une chaîne de caractères.`,
  isEnum: (field: string, values: string[]) => `${field} doit être l'une de ces valeurs: ${values.join(', ')}.`,
  isNumber: (field: string) => `${field} doit être un nombre.`,
  min: (field: string, value: number) => `${field} doit être au moins ${value}.`,
  max: (field: string, value: number) => `${field} ne peut pas dépasser ${value}.`,
  
  // Messages spécifiques aux champs
  name: {
    minLength: () => ValidationMessages.minLength('Le nom', 3),
    maxLength: () => ValidationMessages.maxLength('Le nom', 15),
    required: () => ValidationMessages.required('Le nom'),
    isString: () => ValidationMessages.isString('Le nom'),
  },
  description: {
    minLength: () => ValidationMessages.minLength('La description', 10),
    required: () => ValidationMessages.required('La description'),
    isString: () => ValidationMessages.isString('La description'),
  },
  status: {
    isEnum: () => ValidationMessages.isEnum('Le statut', Object.values(TodoStatus)),
  },
  priority: {
    isNumber: () => ValidationMessages.isNumber('La priorité'),
    min: () => ValidationMessages.min('La priorité', 1),
    max: () => ValidationMessages.max('La priorité', 5),
  },
  owner: {
    required: () => "L'owner est obligatoire.",
    name: {
      required: () => ValidationMessages.required("Le nom de l'owner"),
      isString: () => ValidationMessages.isString("Le nom de l'owner"),
      minLength: () => ValidationMessages.minLength("Le nom de l'owner", 3),
    },
    age: {
      required: () => ValidationMessages.required("L'âge de l'owner"),
      isNumber: () => ValidationMessages.isNumber("L'âge de l'owner"),
      min: () => ValidationMessages.min("L'âge de l'owner", 18),
      max: () => ValidationMessages.max("L'âge de l'owner", 100),
    }
  }
};