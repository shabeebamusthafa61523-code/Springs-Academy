import express from 'express';
import { getExtraIncomes, createExtraIncome, deleteExtraIncome } from '../controllers/extraIncomeController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getExtraIncomes)
  .post(protect, authorize('Super Admin', 'Admin'), createExtraIncome);

router.route('/:id')
  .delete(protect, authorize('Super Admin', 'Admin'), deleteExtraIncome);

export default router;
