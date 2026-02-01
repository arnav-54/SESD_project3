import { ApplicationRepository } from '../repositories/application.repository';
import { JobRepository } from '../repositories/job.repository';
import { IApplication, ApplicationStatus } from '../interfaces/application.interface';
import { AppError } from '../utils/AppError';

export class ApplicationService {
    private applicationRepository: ApplicationRepository;
    private jobRepository: JobRepository;

    constructor() {
        this.applicationRepository = new ApplicationRepository();
        this.jobRepository = new JobRepository();
    }

    async apply(data: Partial<IApplication>, userId: string): Promise<IApplication> {
        // Check if job exists
        const job = await this.jobRepository.findById(data.job as string);
        if (!job) {
            throw new AppError('Job not found', 404);
        }

        // Check if job is active
        if (!job.isActive) {
            throw new AppError('Job is no longer active', 400);
        }

        // Check if user already applied
        const existing = await this.applicationRepository.findAll({ job: data.job, applicant: userId });
        if (existing.length > 0) {
            throw new AppError('You have already applied to this job', 400);
        }

        const applicationData = { ...data, applicant: userId };
        return await this.applicationRepository.create(applicationData);
    }

    async findAll(query: any, userId: string, role: string): Promise<IApplication[]> {
        if (role === 'user') {
            // Users see only their applications
            return await this.applicationRepository.findAll({ applicant: userId });
        } else if (role === 'recruiter') {
            // Recruiters see applications for their jobs
            // Ideally we filter by jobs created by recruiter, but for now allow broader access or filter by jobID
            // This is a simplified logic. In real app, we would query jobs by recruiter, then apps by those jobs.
            if (query.jobId) {
                const job = await this.jobRepository.findById(query.jobId);
                if (job && job.recruiter.toString() === userId) {
                    return await this.applicationRepository.findAll({ job: query.jobId });
                }
                throw new AppError('Not authorized to view applications for this job', 403);
            }
            return []; // Return empty or implement finding all apps for all recruiter's jobs
        }

        // Admin sees all
        return await this.applicationRepository.findAll(query);
    }

    async updateStatus(id: string, status: ApplicationStatus, userId: string): Promise<IApplication> {
        const application = await this.applicationRepository.findById(id);
        if (!application) {
            throw new AppError('Application not found', 404);
        }

        // Verify recruiter owns the job
        const job = await this.jobRepository.findById(application.job.toString());
        if (!job) { // Should not happen
            throw new AppError('Job not found', 404);
        }

        if (job.recruiter.toString() !== userId) {
            throw new AppError('Not authorized to update this application', 403);
        }

        const updated = await this.applicationRepository.update(id, { status });
        return updated!;
    }
}
