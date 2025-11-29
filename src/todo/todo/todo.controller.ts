// src/todo/todo/todo.controller.ts
import { Controller, Post, Body, UsePipes, ValidationPipe, Get, Param, Delete, Patch, Req } from '@nestjs/common';
import { CreateTodoDto } from '../dto/create-todo.dto';
import { UpdateTodoDto } from '../dto/update-todo.dto';
import { TodoService } from '../todo.service';
import { TodoModel } from '../todo.model';
import { Request } from 'express';

interface AuthenticatedRequest extends Request {
  userId: string;
}

@Controller('todo')
@UsePipes(new ValidationPipe({ 
  whitelist: true, 
  forbidNonWhitelisted: true, 
  transform: true,
  transformOptions: {
    enableImplicitConversion: true,
  }
}))
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post()
  addTodo(@Body() createTodoDto: CreateTodoDto, @Req() req: AuthenticatedRequest): TodoModel {
    const userId = req.userId;
    return this.todoService.addTodo(createTodoDto, userId);
  }

  @Get()
  getTodos(): TodoModel[] {
    return this.todoService.getTodos();
  }

  @Get(':id')
  getTodoById(@Param('id') id: string): TodoModel {
    return this.todoService.getTodoById(id);
  }

  @Delete(':id')
  deleteTodo(@Param('id') id: string, @Req() req: AuthenticatedRequest): void {
    const userId = req.userId;
    return this.todoService.deleteTodo(id, userId);
  }

  @Patch(':id')
  updateTodo(@Param('id') id: string, @Body() updateTodoDto: UpdateTodoDto, @Req() req: AuthenticatedRequest): TodoModel {
    const userId = req.userId;
    return this.todoService.updateTodo(id, updateTodoDto, userId);
  }
}