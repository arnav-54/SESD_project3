import mongoose, { Schema } from 'mongoose';
import { IApplication, ApplicationStatus } from '../interfaces/application.interface';

const ApplicationSchema: Schema = new Schema(
    {
        job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
        applicant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        resume: { type: String }, // Could be S3 URL
        coverLetter: { type: String },
        status: { type: String, enum: Object.values(ApplicationStatus), default: ApplicationStatus.APPLIED },
        appliedAt: { type: Date, default: Date.now },
    },
    { timestamps: true }
);

// Prevent duplicate applications for same job
ApplicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

export default mongoose.model<IApplication>('Application', ApplicationSchema);
