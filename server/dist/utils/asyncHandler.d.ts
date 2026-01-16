import { type NextFunction, type Request, type Response } from "express";
export declare function asyncHandler(handler: (req: Request, res: Response, next: NextFunction) => any): (req: Request, res: Response, next: NextFunction) => Promise<void>;
//# sourceMappingURL=asyncHandler.d.ts.map