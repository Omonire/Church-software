import { Request, Response } from 'express';
import * as userRepo from '../models/userRepo';
import { PLAN_LIMITS } from '../models/types';

export const updateUsage = (req: Request, res: Response) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ message: 'Email is required' });
  }

  const user = userRepo.getUserByEmail(email);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const limit = PLAN_LIMITS[user.plan];

  if (user.scans_used_today >= limit) {
    return res.status(403).json({
      message: 'Daily scan limit reached for your plan',
      limit,
      used: user.scans_used_today,
    });
  }

  const updatedUser = userRepo.updateUser(email, {
    scans_used_today: user.scans_used_today + 1,
  });

  res.json({
    message: 'Usage updated successfully',
    scans_used_today: updatedUser?.scans_used_today,
  });
};
