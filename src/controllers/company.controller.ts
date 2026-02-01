import { Request, Response, NextFunction } from 'express';
import { CompanyService } from '../services/company.service';
import { catchAsync } from '../utils/catchAsync';
import mongoose from 'mongoose';

export class CompanyController {
    private companyService: CompanyService;

    constructor() {
        this.companyService = new CompanyService();
    }

    create = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const company = await this.companyService.create(req.body, (req.user!._id as mongoose.Types.ObjectId).toString());
        res.status(201).json({
            status: 'success',
            data: { company },
        });
    });

    getAll = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const companies = await this.companyService.findAll(req.query);
        res.status(200).json({
            status: 'success',
            results: companies.length,
            data: { companies },
        });
    });

    getOne = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const company = await this.companyService.findById(req.params.id as string);
        res.status(200).json({
            status: 'success',
            data: { company },
        });
    });

    update = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const company = await this.companyService.update(req.params.id as string, req.body, (req.user!._id as mongoose.Types.ObjectId).toString());
        res.status(200).json({
            status: 'success',
            data: { company },
        });
    });

    delete = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        await this.companyService.delete(req.params.id as string, (req.user!._id as mongoose.Types.ObjectId).toString());
        res.status(204).json({
            status: 'success',
            data: null,
        });
    });
}
