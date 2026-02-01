import mongoose, { Model, Document, QueryOptions, FilterQuery } from 'mongoose';
import { IBaseRepository } from '../interfaces/base.repository.interface';

export abstract class BaseRepository<T extends Document> implements IBaseRepository<T> {
    constructor(protected readonly model: Model<T>) { }

    async create(data: Partial<T>): Promise<T> {
        return await this.model.create(data);
    }

    async findById(id: string): Promise<T | null> {
        return await this.model.findById(id);
    }

    async findAll(filter: FilterQuery<T> = {}, options: QueryOptions = {}): Promise<T[]> {
        return await this.model.find(filter, null, options);
    }

    async update(id: string, data: Partial<T>): Promise<T | null> {
        return await this.model.findByIdAndUpdate(id, data, { new: true, runValidators: true });
    }

    async delete(id: string): Promise<T | null> {
        return await this.model.findByIdAndDelete(id);
    }
}
