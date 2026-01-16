export declare class ErrorHandler extends Error {
    statusCode: number;
    data: any;
    errors: any[];
    success: boolean;
    constructor(message?: string, statusCode?: number, data?: any, errors?: any[], stack?: string);
}
//# sourceMappingURL=err_handler.d.ts.map