import { Request, Response } from 'express';
import * as paystackService from '../services/paystackService';
import * as userRepo from '../models/userRepo';
import { Plan } from '../models/types';

export const createPayment = async (req: Request, res: Response) => {
  const { email, plan } = req.body;

  if (!email || !plan) {
    return res.status(400).json({ message: 'Email and plan are required' });
  }

  if (!Object.values(Plan).includes(plan)) {
    return res.status(400).json({ message: 'Invalid plan selected' });
  }

  try {
    const data = await paystackService.initializeTransaction(email, plan as Plan);
    res.json(data);
  } catch (error: any) {
    console.error('Paystack initialization error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Failed to initialize payment', error: error.message });
  }
};

export const verifyPayment = async (req: Request, res: Response) => {
  const { reference } = req.body;

  if (!reference) {
    return res.status(400).json({ message: 'Transaction reference is required' });
  }

  try {
    const data = await paystackService.verifyTransaction(reference);

    if (data.status && data.data.status === 'success') {
      const { email, plan } = data.data.metadata;

      userRepo.updateUser(email, { plan });

      return res.json({
        message: 'Payment verified and plan upgraded',
        user: userRepo.getUserByEmail(email),
      });
    }

    res.status(400).json({ message: 'Payment verification failed', data });
  } catch (error: any) {
    console.error('Paystack verification error:', error.response?.data || error.message);
    res.status(500).json({ message: 'Failed to verify payment', error: error.message });
  }
};

export const handleWebhook = async (req: Request, res: Response) => {
  // Paystack sends webhooks to notify about events
  const event = req.body;

  if (event.event === 'charge.success') {
    const { email, plan } = event.data.metadata;
    userRepo.updateUser(email, { plan });
    console.log(`Webhook: Upgraded ${email} to ${plan}`);
  }

  res.sendStatus(200);
};
