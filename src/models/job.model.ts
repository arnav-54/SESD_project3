import mongoose, { Schema } from 'mongoose';
import { IJob, JobType, JobLevel } from '../interfaces/job.interface';

const JobSchema: Schema = new Schema(
    {
        title: { type: String, required: true, trim: true },
        description: { type: String, required: true },
        company: { type: mongoose.Schema.Types.ObjectId, ref: 'Company', required: true },
        recruiter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        location: { type: String, required: true },
        salary: { type: Number },
        type: { type: String, enum: Object.values(JobType), default: JobType.FULL_TIME },
        level: { type: String, enum: Object.values(JobLevel), default: JobLevel.ENTRY },
        requirements: [{ type: String }],
        isActive: { type: Boolean, default: true },
        postedAt: { type: Date, default: Date.now },
        expiresAt: { type: Date },
    },
    { timestamps: true }
);

// Indexes for search and optimization
JobSchema.index({ title: 'text', description: 'text', requirements: 'text' });
JobSchema.index({ company: 1 });
JobSchema.index({ type: 1, level: 1 });

export default mongoose.model<IJob>('Job', JobSchema);
