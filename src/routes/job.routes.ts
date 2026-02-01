import { Router } from 'express';
import { JobController } from '../controllers/job.controller';
import { protect, restrictTo } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { z } from 'zod';
import { JobType, JobLevel } from '../interfaces/job.interface';

const router = Router();
const jobController = new JobController();

const createJobSchema = z.object({
    body: z.object({
        title: z.string().min(3),
        description: z.string().min(10),
        company: z.string(), // Company ID
        location: z.string(),
        salary: z.number().optional(),
        type: z.nativeEnum(JobType).optional(),
        level: z.nativeEnum(JobLevel).optional(),
        requirements: z.array(z.string()).optional(),
    }),
});

const updateJobSchema = z.object({
    body: z.object({
        title: z.string().min(3).optional(),
        description: z.string().min(10).optional(),
        location: z.string().optional(),
        salary: z.number().optional(),
        type: z.nativeEnum(JobType).optional(),
        level: z.nativeEnum(JobLevel).optional(),
        requirements: z.array(z.string()).optional(),
        isActive: z.boolean().optional(),
    }),
});

router
    .route('/')
    .get(jobController.getAll)
    .post(protect, restrictTo('recruiter', 'admin'), validate(createJobSchema), jobController.create);

router
    .route('/:id')
    .get(jobController.getOne)
    .patch(protect, restrictTo('recruiter', 'admin'), validate(updateJobSchema), jobController.update)
    .delete(protect, restrictTo('recruiter', 'admin'), jobController.delete);

export default router;
