import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth.service';
import { catchAsync } from '../utils/catchAsync';

export class AuthController {
    private authService: AuthService;

    constructor() {
        this.authService = new AuthService();
    }

    register = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const { user, token } = await this.authService.register(req.body);

        res.status(201).json({
            status: 'success',
            token,
            data: { user },
        });
    });

    login = catchAsync(async (req: Request, res: Response, next: NextFunction) => {
        const { email, password } = req.body;
        const { user, token } = await this.authService.login(email, password);

        res.status(200).json({
            status: 'success',
            token,
            data: { user },
        });
    });
}
