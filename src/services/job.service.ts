import { JobRepository } from '../repositories/job.repository';
import { IJob } from '../interfaces/job.interface';
import { AppError } from '../utils/AppError';
import { CompanyRepository } from '../repositories/company.repository';

export class JobService {
    private jobRepository: JobRepository;
    private companyRepository: CompanyRepository;

    constructor() {
        this.jobRepository = new JobRepository();
        this.companyRepository = new CompanyRepository();
    }

    async create(data: Partial<IJob>, userId: string): Promise<IJob> {
        // Verify company exists and user owns it
        const company = await this.companyRepository.findById(data.company as string);
        if (!company) {
            throw new AppError('Company not found', 404);
        }
        if (company.createdBy.toString() !== userId) {
            throw new AppError('You are not authorized to post jobs for this company', 403);
        }

        const jobData = { ...data, recruiter: userId };
        return await this.jobRepository.create(jobData);
    }

    async findAll(query: any): Promise<IJob[]> {
        // Basic implementation: filtering
        const filter: any = {};
        if (query.title) {
            filter.$text = { $search: query.title };
        }
        if (query.type) {
            filter.type = query.type;
        }
        if (query.level) {
            filter.level = query.level;
        }
        if (query.location) {
            filter.location = { $regex: query.location, $options: 'i' };
        }

        // Pagination (basic)
        // could be enhanced with limit/skip options

        return await this.jobRepository.findAll(filter);
    }

    async findById(id: string): Promise<IJob> {
        const job = await this.jobRepository.findById(id);
        if (!job) {
            throw new AppError('Job not found', 404);
        }
        return job;
    }

    async update(id: string, data: Partial<IJob>, userId: string): Promise<IJob> {
        const job = await this.jobRepository.findById(id);
        if (!job) {
            throw new AppError('Job not found', 404);
        }

        if (job.recruiter.toString() !== userId) {
            throw new AppError('Not authorized to update this job', 403);
        }

        const updatedJob = await this.jobRepository.update(id, data);
        return updatedJob!;
    }

    async delete(id: string, userId: string): Promise<void> {
        const job = await this.jobRepository.findById(id);
        if (!job) {
            throw new AppError('Job not found', 404);
        }

        if (job.recruiter.toString() !== userId) {
            throw new AppError('Not authorized to delete this job', 403);
        }

        await this.jobRepository.delete(id);
    }
}
