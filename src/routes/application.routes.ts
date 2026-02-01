import { Router } from 'express';
import { ApplicationController } from '../controllers/application.controller';
import { protect, restrictTo } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { z } from 'zod';
import { ApplicationStatus } from '../interfaces/application.interface';

const router = Router();
const applicationController = new ApplicationController();

const createApplicationSchema = z.object({
    body: z.object({
        job: z.string(), // Job ID
        resume: z.string().url().optional(),
        coverLetter: z.string().optional(),
    }),
});

const updateApplicationStatusSchema = z.object({
    body: z.object({
        status: z.nativeEnum(ApplicationStatus),
    }),
});

router
    .route('/')
    .get(protect, applicationController.getAll)
    .post(protect, restrictTo('user'), validate(createApplicationSchema), applicationController.apply);

router
    .route('/:id/status')
    .patch(protect, restrictTo('recruiter', 'admin'), validate(updateApplicationStatusSchema), applicationController.updateStatus);

export default router;
