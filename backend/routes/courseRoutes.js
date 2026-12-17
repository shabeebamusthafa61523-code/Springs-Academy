import express from 'express';
import { getCourses, createCourse, updateCourse, deleteCourse } from '../controllers/courseController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getCourses)
  .post(protect, authorize('Super Admin', 'Admin'), createCourse);

router.route('/:id')
  .put(protect, authorize('Super Admin', 'Admin'), updateCourse)
  .delete(protect, authorize('Super Admin', 'Admin'), deleteCourse);

export default router;
