import { Document } from "mongoose";
interface IUser extends Document {
    name: string;
    email: string;
    password?: string;
    grokAPIKey?: string;
    cohereAPIKey?: string;
    createdAt: Date;
    updatedAt: Date;
    accessToken?: string;
    isPasswordCorrect(password: string): Promise<boolean>;
    getAccessToken(): string;
    decryptCohereAPIKey(): Promise<string>;
    decryptGrokAPIKey(): Promise<string>;
}
declare const User: import("mongoose").Model<IUser, {}, {}, {}, Document<unknown, {}, IUser, {}, import("mongoose").DefaultSchemaOptions> & IUser & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IUser>;
export { User, type IUser };
//# sourceMappingURL=user.model.d.ts.map