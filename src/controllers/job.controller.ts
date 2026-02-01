import { Request, Response, NextFunction } from 'express';
import { JobService } from '../services/job.service';
import { catchAsync } from '../utils/catchAsync';
import mongoose from 'mongoose';

export class JobController {
    private jobService: JobService;

    constructor() {
        this.jobService = new JobService();
    }

    create = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const job = await this.jobService.create(req.body, (req.user!._id as mongoose.Types.ObjectId).toString());
        res.status(201).json({
            status: 'success',
            data: { job },
        });
    });

    getAll = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const jobs = await this.jobService.findAll(req.query);
        res.status(200).json({
            status: 'success',
            results: jobs.length,
            data: { jobs },
        });
    });

    getOne = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const job = await this.jobService.findById(req.params.id as string);
        res.status(200).json({
            status: 'success',
            data: { job },
        });
    });

    update = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const job = await this.jobService.update(req.params.id as string, req.body, (req.user!._id as mongoose.Types.ObjectId).toString());
        res.status(200).json({
            status: 'success',
            data: { job },
        });
    });

    delete = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        await this.jobService.delete(req.params.id as string, (req.user!._id as mongoose.Types.ObjectId).toString());
        res.status(204).json({
            status: 'success',
            data: null,
        });
    });
}
