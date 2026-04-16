import axios from 'axios';
import { config } from '../config';
import { Plan, PLAN_PRICES } from '../models/types';

const PAYSTACK_API = 'https://api.paystack.co';

export const initializeTransaction = async (email: string, plan: Plan) => {
  const amount = PLAN_PRICES[plan] * 100; // Paystack expects amount in kobo

  const response = await axios.post(
    `${PAYSTACK_API}/transaction/initialize`,
    {
      email,
      amount,
      metadata: {
        email,
        plan,
      },
    },
    {
      headers: {
        Authorization: `Bearer ${config.paystackSecretKey}`,
        'Content-Type': 'application/json',
      },
    }
  );

  return response.data;
};

export const verifyTransaction = async (reference: string) => {
  const response = await axios.get(`${PAYSTACK_API}/transaction/verify/${reference}`, {
    headers: {
      Authorization: `Bearer ${config.paystackSecretKey}`,
    },
  });

  return response.data;
};
