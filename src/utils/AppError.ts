export class AppError extends Error {
    public verify: boolean;
    public status: string;


    constructor(public message: string, public statusCode: number) {
        super(message);
        this.statusCode = statusCode;
        this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
        this.verify = true;

        Error.captureStackTrace(this, this.constructor);
    }
}
