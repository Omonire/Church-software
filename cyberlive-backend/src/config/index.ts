import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: process.env.PORT || 3001,
  paystackSecretKey: process.env.PAYSTACK_SECRET_KEY || '',
  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:5173',
};
