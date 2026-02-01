import Application from '../models/application.model';
import { IApplication } from '../interfaces/application.interface';
import { BaseRepository } from './base.repository';

export class ApplicationRepository extends BaseRepository<IApplication> {
    constructor() {
        super(Application);
    }
}
