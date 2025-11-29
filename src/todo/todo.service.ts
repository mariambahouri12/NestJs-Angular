// src/todo/todo.service.ts
import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { TodoModel, TodoStatus } from './todo.model';
import { OwnerModel } from './models/owner.model';
import { CreateTodoDto } from './dto/create-todo.dto';
import { UpdateTodoDto } from './dto/update-todo.dto';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class TodoService {
  private todos: TodoModel[] = [
    new TodoModel(
      '1', 
      'Apprendre NestJS', 
      'Créer un projet avec NestJS', 
      TodoStatus.EN_ATTENTE, 
      2,
      new OwnerModel('Alice', 25),
      'user123'
    ),
    new TodoModel(
      '2', 
      'Faire les TP', 
      'Compléter les exercices', 
      TodoStatus.EN_COURS, 
      1,
      new OwnerModel('Bob', 30),
      'user456'
    ),
    new TodoModel(
      '3', 
      'Tester l\'application', 
      'Vérifier que tout fonctionne', 
      TodoStatus.FINALISE, 
      3,
      new OwnerModel('Charlie', 28),
      'user123'
    ),
  ];

  // Récupérer tous les todos
  getTodos(): TodoModel[] {
    return this.todos;
  }

  // Ajouter un todo
  addTodo(dto: CreateTodoDto, userId: string): TodoModel {
    const newTodo = new TodoModel(
      uuidv4(),
      dto.name,
      dto.description,
      dto.status ?? TodoStatus.EN_ATTENTE,
      dto.priority ?? 1,
      new OwnerModel(dto.owner.name, dto.owner.age),
      userId
    );
    this.todos.push(newTodo);
    return newTodo;
  }

  // Récupérer un todo par son id
  getTodoById(id: string): TodoModel {
    const todo = this.todos.find(t => t.id === id);
    if (!todo) {
      throw new NotFoundException(`Todo avec id ${id} non trouvé`);
    }
    return todo;
  }

  // Supprimer un todo par son id
  deleteTodo(id: string, userId: string): void {
    const todo = this.getTodoById(id);
    
    // Vérifier que l'utilisateur est le créateur du todo
    if (todo.createdBy !== userId) {
      throw new ForbiddenException('Vous ne pouvez supprimer que vos propres todos');
    }
    
    const index = this.todos.findIndex(t => t.id === id);
    this.todos.splice(index, 1);
  }

  // Mettre à jour un todo
  updateTodo(id: string, dto: UpdateTodoDto, userId: string): TodoModel {
    const todo = this.getTodoById(id);
    
    // Vérifier que l'utilisateur est le créateur du todo
    if (todo.createdBy !== userId) {
      throw new ForbiddenException('Vous ne pouvez modifier que vos propres todos');
    }

    Object.keys(dto).forEach(key => {
      if (dto[key] !== undefined) {
        if (key === 'owner' && dto.owner) {
          todo.owner.name = dto.owner.name ?? todo.owner.name;
          todo.owner.age = dto.owner.age ?? todo.owner.age;
        } else {
          todo[key] = dto[key];
        }
      }
    });

    return todo;
  }
}