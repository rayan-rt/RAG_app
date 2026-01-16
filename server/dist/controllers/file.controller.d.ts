import { type NextFunction, type Request, type Response } from "express";
declare const getUserFiles: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const uploadFile: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const chatWithFile: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export { uploadFile, chatWithFile, getUserFiles };
//# sourceMappingURL=file.controller.d.ts.map