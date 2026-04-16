import { Request, Response, NextFunction } from 'express';

// Simple authentication middleware for demonstration
// In a real application, this would verify a JWT or session
export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized: Missing or invalid token' });
  }

  // For this prototype, we'll accept 'test-token' as valid
  const token = authHeader.split(' ')[1];
  if (token !== 'test-token') {
    return res.status(401).json({ message: 'Unauthorized: Invalid token' });
  }

  next();
};
