import { CompanyRepository } from '../repositories/company.repository';
import { ICompany } from '../interfaces/company.interface';
import { AppError } from '../utils/AppError';

export class CompanyService {
    private companyRepository: CompanyRepository;

    constructor() {
        this.companyRepository = new CompanyRepository();
    }

    async create(data: Partial<ICompany>, userId: string): Promise<ICompany> {
        const companyData = { ...data, createdBy: userId };
        return await this.companyRepository.create(companyData);
    }

    async findAll(query: any): Promise<ICompany[]> {
        // Basic search/filter can be passed to findAll
        return await this.companyRepository.findAll(query);
    }

    async findById(id: string): Promise<ICompany> {
        const company = await this.companyRepository.findById(id);
        if (!company) {
            throw new AppError('Company not found', 404);
        }
        return company;
    }

    async update(id: string, data: Partial<ICompany>, userId: string): Promise<ICompany> {
        const company = await this.companyRepository.findById(id);
        if (!company) {
            throw new AppError('Company not found', 404);
        }

        if (company.createdBy.toString() !== userId) {
            throw new AppError('Not authorized to update this company', 403);
        }

        const updatedCompany = await this.companyRepository.update(id, data);
        return updatedCompany!;
    }

    async delete(id: string, userId: string): Promise<void> {
        const company = await this.companyRepository.findById(id);
        if (!company) {
            throw new AppError('Company not found', 404);
        }

        if (company.createdBy.toString() !== userId) {
            throw new AppError('Not authorized to delete this company', 403);
        }

        await this.companyRepository.delete(id);
    }
}
