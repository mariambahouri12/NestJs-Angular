// src/middleware/logging.middleware.ts
import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

@Injectable()
export class LoggingMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const { method, originalUrl, ip } = req;
    const timestamp = new Date().toISOString();
    
    // Log de la requête entrante
    console.log(`[${timestamp}] ${method} ${originalUrl} - IP: ${ip}`);
    
    // Passer au middleware suivant
    next();
  }
}