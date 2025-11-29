// src/todo/todo.model.ts
import { OwnerModel } from './models/owner.model';

export enum TodoStatus {
  EN_ATTENTE = 'En attente',
  EN_COURS = 'En cours',
  FINALISE = 'Finalisé',
}

export class TodoModel {
  constructor(
    public id: string,
    public name: string,
    public description: string,
    public statut: TodoStatus,
    public priority: number = 1,
    public owner: OwnerModel,
    public createdBy: string, // Nouveau champ: ID de l'utilisateur qui a créé le todo
    public dateCreation: Date = new Date()
  ) {}
}