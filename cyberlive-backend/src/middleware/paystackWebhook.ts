import crypto from 'crypto';
import { Request, Response, NextFunction } from 'express';
import { config } from '../config';

export const verifyPaystackSignature = (req: Request, res: Response, next: NextFunction) => {
  const hash = crypto
    .createHmac('sha512', config.paystackSecretKey)
    .update(JSON.stringify(req.body))
    .digest('hex');

  if (hash !== req.headers['x-paystack-signature']) {
    console.error('Paystack webhook signature verification failed');
    return res.sendStatus(401);
  }

  next();
};
