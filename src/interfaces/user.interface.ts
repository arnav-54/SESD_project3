import { Document } from 'mongoose';

export enum UserRole {
    USER = 'user',
    RECRUITER = 'recruiter',
    ADMIN = 'admin'
}

export interface IUser extends Document {
    name: string;
    email: string;
    password?: string;
    role: UserRole;
    createdAt: Date;
    updatedAt: Date;
    comparePassword(candidatePassword: string): Promise<boolean>;
}
