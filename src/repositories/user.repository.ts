import User from '../models/user.model';
import { IUser } from '../interfaces/user.interface';
import { BaseRepository } from './base.repository';

export class UserRepository extends BaseRepository<IUser> {
    constructor() {
        super(User);
    }

    async findByEmail(email: string): Promise<IUser | null> {
        return await this.model.findOne({ email }).select('+password');
    }
}
