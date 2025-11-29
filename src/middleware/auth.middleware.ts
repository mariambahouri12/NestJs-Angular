// src/middleware/auth.middleware.ts
import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { verify } from 'jsonwebtoken';

// Interface pour le payload JWT
interface JwtPayload {
  userId: string;
  username?: string;
}

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    // Vérifier l'existence du header 'auth-user'
    const authHeader = req.headers['auth-user'] as string;
    
    if (!authHeader) {
      throw new UnauthorizedException('Token d\'authentification manquant');
    }

    try {
      // Décoder le token JWT
      const decoded = verify(authHeader, 'votre-secret-jwt') as JwtPayload;
      
      // Vérifier la présence du userId
      if (!decoded.userId) {
        throw new UnauthorizedException('Token invalide: userId manquant');
      }

      // Injecter le userId dans l'objet request
      (req as any).userId = decoded.userId;
      
      // Passer au middleware suivant
      next();
      
    } catch (error) {
      throw new UnauthorizedException('Token invalide ou expiré');
    }
  }
}