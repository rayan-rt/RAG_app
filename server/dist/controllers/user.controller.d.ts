import { type NextFunction, type Request, type Response } from "express";
declare const signup: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const signin: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const signout: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const getAllUsers: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const getUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const getCurrentUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const updateUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const deleteUser: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const setGrokAPIKey: (req: Request, res: Response, next: NextFunction) => Promise<void>;
declare const setCohereAPIKey: (req: Request, res: Response, next: NextFunction) => Promise<void>;
export { signup, signin, signout, getAllUsers, getUser, getCurrentUser, updateUser, deleteUser, setGrokAPIKey, setCohereAPIKey, };
//# sourceMappingURL=user.controller.d.ts.map