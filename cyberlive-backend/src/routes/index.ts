import { Router } from 'express';
import * as userController from '../controllers/userController';
import * as usageController from '../controllers/usageController';
import * as paymentController from '../controllers/paymentController';
import { validateRequestBody } from '../middleware/validation';
import { authMiddleware } from '../middleware/auth';
import { verifyPaystackSignature } from '../middleware/paystackWebhook';

const router = Router();

// User routes - protected
router.get('/user', authMiddleware, userController.getUser);
router.get('/usage', authMiddleware, userController.getUsage);

// Usage routes - protected
router.post(
  '/update-usage',
  authMiddleware,
  validateRequestBody(['email']),
  usageController.updateUsage
);

// Payment routes
router.post(
  '/create-payment',
  authMiddleware,
  validateRequestBody(['email', 'plan']),
  paymentController.createPayment
);
router.post(
  '/verify-payment',
  authMiddleware,
  validateRequestBody(['reference']),
  paymentController.verifyPayment
);

// Webhook - signature verified
router.post('/webhook', verifyPaystackSignature, paymentController.handleWebhook);

export default router;
