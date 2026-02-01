import { Request, Response, NextFunction } from 'express';
import { ApplicationService } from '../services/application.service';
import { catchAsync } from '../utils/catchAsync';
import mongoose from 'mongoose';

export class ApplicationController {
    private applicationService: ApplicationService;

    constructor() {
        this.applicationService = new ApplicationService();
    }

    apply = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const application = await this.applicationService.apply(req.body, (req.user!._id as mongoose.Types.ObjectId).toString());
        res.status(201).json({
            status: 'success',
            data: { application },
        });
    });

    getAll = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        // Determine user role and ID
        const userId = (req.user!._id as mongoose.Types.ObjectId).toString();
        const role = req.user!.role;

        const applications = await this.applicationService.findAll(req.query, userId, role);
        res.status(200).json({
            status: 'success',
            results: applications.length,
            data: { applications },
        });
    });

    updateStatus = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const { status } = req.body;
        const application = await this.applicationService.updateStatus(req.params.id as string, status, (req.user!._id as mongoose.Types.ObjectId).toString());
        res.status(200).json({
            status: 'success',
            data: { application },
        });
    });
}
