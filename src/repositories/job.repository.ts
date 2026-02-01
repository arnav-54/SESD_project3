import Job from '../models/job.model';
import { IJob } from '../interfaces/job.interface';
import { BaseRepository } from './base.repository';

export class JobRepository extends BaseRepository<IJob> {
    constructor() {
        super(Job);
    }
}
