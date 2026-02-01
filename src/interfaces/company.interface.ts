import { Document } from 'mongoose';

export interface ICompany extends Document {
    name: string;
    description: string;
    website?: string;
    location?: string;
    createdBy: string; // User ID (Recruiter)
    createdAt: Date;
    updatedAt: Date;
}
