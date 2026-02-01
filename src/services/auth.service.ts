import jwt from 'jsonwebtoken';
import { UserRepository } from '../repositories/user.repository';
import { IUser, UserRole } from '../interfaces/user.interface';
import { AppError } from '../utils/AppError';
import mongoose from 'mongoose';

export class AuthService {
    private userRepository: UserRepository;

    constructor() {
        this.userRepository = new UserRepository();
    }

    private signToken(id: string): string {
        return jwt.sign({ id }, process.env.JWT_SECRET!, {
            expiresIn: process.env.JWT_EXPIRES_IN as string,
        });
    }

    async register(data: Partial<IUser>): Promise<{ user: IUser; token: string }> {
        // Check if user exists
        const existingUser = await this.userRepository.findByEmail(data.email!);
        if (existingUser) {
            throw new AppError('Email already exists', 400);
        }

        const user = await this.userRepository.create(data);
        const token = this.signToken((user._id as mongoose.Types.ObjectId).toString());

        return { user, token };
    }

    async login(email: string, password: string): Promise<{ user: IUser; token: string }> {
        const user = await this.userRepository.findByEmail(email);

        if (!user || !(await user.comparePassword(password))) {
            throw new AppError('Incorrect email or password', 401);
        }

        const token = this.signToken((user._id as mongoose.Types.ObjectId).toString());
        return { user, token };
    }
}
