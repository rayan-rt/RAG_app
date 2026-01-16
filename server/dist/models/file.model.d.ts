import mongoose, { Document } from "mongoose";
interface IFile extends Document {
    filename: string;
    originalname: string;
    path: string;
    size: number;
    userId: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
    status: string;
}
declare const File: mongoose.Model<IFile, {}, {}, {}, mongoose.Document<unknown, {}, IFile, {}, mongoose.DefaultSchemaOptions> & IFile & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}, any, IFile>;
export { File, type IFile };
//# sourceMappingURL=file.model.d.ts.map