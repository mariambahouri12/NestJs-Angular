// src/middleware/logger.middleware.ts
import { Request, Response, NextFunction } from 'express';

export function loggerMiddleware(req: Request, res: Response, next: NextFunction) {
  const { method, ip } = req;
  const userAgent = req.get('user-agent') || 'Unknown';
  
  // Afficher les informations de la requête
  console.log('=== REQUÊTE ENTRANTE ===');
  console.log(`IP: ${ip}`);
  console.log(`User-Agent: ${userAgent}`);
  console.log(`Méthode: ${method}`);
  console.log('========================');
  
  // Passer au middleware suivant
  next();
}