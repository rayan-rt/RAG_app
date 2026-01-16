import { type NextFunction, type Request, type Response } from "express";
declare function isAuthenticated(req: Request, res: Response, next: NextFunction): Promise<void | Response<any, Record<string, any>>>;
export { isAuthenticated };
//# sourceMappingURL=auth.middleware.d.ts.map