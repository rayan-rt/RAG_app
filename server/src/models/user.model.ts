import bcrypt from "bcrypt";
import jsonwebtoken from "jsonwebtoken";
import { Document, model, Schema } from "mongoose";

const userSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    grokAPIKey: {
      type: String,
      required: false,
    },
    cohereAPIKey: {
      type: String,
      required: false,
    },
    accessToken: {
      type: String,
      require: false,
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function () {
  if (this.isModified("password"))
    this.password = await bcrypt.hash(String(this.password), 10);

  if (this.isModified("grokAPIKey"))
    this.grokAPIKey = await bcrypt.hash(String(this.grokAPIKey), 10);

  if (this.isModified("cohereAPIKey"))
    this.cohereAPIKey = await bcrypt.hash(String(this.cohereAPIKey), 10);
});

userSchema.methods.isPasswordCorrect = async function (password: string) {
  return await bcrypt.compare(password, this.password);
};

userSchema.methods.decryptCohereAPIKey = async function (cohereAPIKey: string) {
  return await bcrypt.compare(cohereAPIKey, this.cohereAPIKey);
};

userSchema.methods.decryptGrokAPIKey = async function (grokAPIKey: string) {
  return await bcrypt.compare(grokAPIKey, this.grokAPIKey);
};

userSchema.methods.getAccessToken = function () {
  let payload = {
    _id: this._id,
    name: this.name,
    email: this.email,
  };

  return (jsonwebtoken as any).sign(
    payload,
    process.env.ACCESS_JWT_SECRET || "secret",
    {
      expiresIn: process.env.ACCESS_JWT_EXPIRY || "1d",
    }
  );
};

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

const User = model<IUser>("User", userSchema);

export { User, type IUser };
