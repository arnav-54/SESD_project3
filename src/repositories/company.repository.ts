import Company from '../models/company.model';
import { ICompany } from '../interfaces/company.interface';
import { BaseRepository } from './base.repository';

export class CompanyRepository extends BaseRepository<ICompany> {
    constructor() {
        super(Company);
    }
}
