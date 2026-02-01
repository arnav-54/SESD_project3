import { Document } from 'mongoose';

export enum ApplicationStatus {
    APPLIED = 'Applied',
    REVIEWING = 'Reviewing',
    SHORTLISTED = 'Shortlisted',
    REJECTED = 'Rejected',
    HIRED = 'Hired'
}

export interface IApplication extends Document {
    job: string; // Job ID
    applicant: string; // User ID
    resume?: string; // URL to resume
    coverLetter?: string;
    status: ApplicationStatus;
    appliedAt: Date;
}
