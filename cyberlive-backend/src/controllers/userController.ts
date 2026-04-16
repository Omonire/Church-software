import { Request, Response } from 'express';
import * as userRepo from '../models/userRepo';

export const getUser = (req: Request, res: Response) => {
  const { email } = req.query;

  if (!email || typeof email !== 'string') {
    return res.status(400).json({ message: 'Email is required' });
  }

  let user = userRepo.getUserByEmail(email);

  if (!user) {
    // For the sake of this example, if user doesn't exist, we create one as FREE
    user = userRepo.createUser(email, 'New User');
  }

  res.json(user);
};

export const getUsage = (req: Request, res: Response) => {
  const { email } = req.query;

  if (!email || typeof email !== 'string') {
    return res.status(400).json({ message: 'Email is required' });
  }

  const user = userRepo.getUserByEmail(email);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json({
    scans_used_today: user.scans_used_today,
    plan: user.plan,
    last_reset_date: user.last_reset_date,
  });
};
