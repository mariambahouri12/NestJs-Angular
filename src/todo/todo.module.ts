// src/todo/todo.module.ts
import { Module, MiddlewareConsumer, RequestMethod } from '@nestjs/common';
import { TodoController } from './todo/todo.controller';
import { TodoService } from './todo.service';
import { CommonModuleModule } from '../common-module/common-module.module';
import { AuthMiddleware } from '../middleware/auth.middleware';

@Module({
  imports: [CommonModuleModule], 
  controllers: [TodoController],
  providers: [TodoService],
  exports: [TodoService],
})
export class TodoModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthMiddleware)
      .forRoutes(
        { path: 'todo', method: RequestMethod.POST },
        { path: 'todo/:id', method: RequestMethod.PATCH },
        { path: 'todo/:id', method: RequestMethod.DELETE }
      );
  }
}