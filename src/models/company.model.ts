import mongoose, { Schema } from 'mongoose';
import { ICompany } from '../interfaces/company.interface';

const CompanySchema: Schema = new Schema(
    {
        name: { type: String, required: true, trim: true },
        description: { type: String, required: true },
        website: { type: String },
        location: { type: String },
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    },
    { timestamps: true }
);

export default mongoose.model<ICompany>('Company', CompanySchema);
