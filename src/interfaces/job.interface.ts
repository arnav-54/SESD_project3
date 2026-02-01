import { Document } from 'mongoose';

export enum JobType {
    FULL_TIME = 'Full-time',
    PART_TIME = 'Part-time',
    CONTRACT = 'Contract',
    INTERNSHIP = 'Internship',
    REMOTE = 'Remote'
}

export enum JobLevel {
    ENTRY = 'Entry',
    MID = 'Mid',
    SENIOR = 'Senior',
    LEAD = 'Lead'
}

export interface IJob extends Document {
    title: string;
    description: string;
    company: string; // Company ID
    recruiter: string; // User ID
    location: string;
    salary?: number;
    type: JobType;
    level: JobLevel;
    requirements: string[]; // List of skills/requirements
    isActive: boolean;
    postedAt: Date;
    expiresAt?: Date;
}
