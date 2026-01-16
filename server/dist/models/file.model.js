import mongoose, { Document, model, Schema } from "mongoose";
const fileSchema = new Schema({
    filename: { type: String, required: true },
    originalname: { type: String, required: true },
    path: { type: String, required: true },
    size: { type: Number, required: true },
    status: { type: String, required: false, default: "pending" },
    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
}, { timestamps: true });
const File = model("File", fileSchema);
export { File };
//# sourceMappingURL=file.model.js.map