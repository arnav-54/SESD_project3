import mongoose, { Schema } from 'mongoose';
import bcrypt from 'bcryptjs';
import { IUser, UserRole } from '../interfaces/user.interface';

const UserSchema = new Schema<IUser>(
    {
        name: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true, select: false },
        role: { type: String, enum: Object.values(UserRole), default: UserRole.USER },
    },
    { timestamps: true }
);

(UserSchema as any).pre('save', async function (this: any, next: (err?: mongoose.CallbackError) => void) {
    const user = this as unknown as IUser;
    if (!user.isModified('password')) return next();
    user.password = await bcrypt.hash(user.password!, 12);
    next();
});

UserSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
    return await bcrypt.compare(candidatePassword, this.password!);
};

export default mongoose.model<IUser>('User', UserSchema);
