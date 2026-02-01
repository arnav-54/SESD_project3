import { Router } from 'express';
import { CompanyController } from '../controllers/company.controller';
import { protect, restrictTo } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { z } from 'zod';

const router = Router();
const companyController = new CompanyController();

const createCompanySchema = z.object({
    body: z.object({
        name: z.string().min(2),
        description: z.string().min(10),
        website: z.string().url().optional(),
        location: z.string().optional(),
    }),
});

const updateCompanySchema = z.object({
    body: z.object({
        name: z.string().min(2).optional(),
        description: z.string().min(10).optional(),
        website: z.string().url().optional(),
        location: z.string().optional(),
    }),
});

router
    .route('/')
    .get(companyController.getAll)
    .post(protect, restrictTo('recruiter', 'admin'), validate(createCompanySchema), companyController.create);

router
    .route('/:id')
    .get(companyController.getOne)
    .patch(protect, restrictTo('recruiter', 'admin'), validate(updateCompanySchema), companyController.update)
    .delete(protect, restrictTo('recruiter', 'admin'), companyController.delete);

export default router;
