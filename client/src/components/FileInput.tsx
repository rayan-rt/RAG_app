"use client";

import api from "@/lib/axios";
import { Loader2, UploadCloud } from "lucide-react";
import { ChangeEvent, useState } from "react";
import toast from "react-hot-toast";

export default function FileInput() {
  const [isUploading, setIsUploading] = useState(false);

  async function handleFileUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // console.log("File selected:", file.name);

    setIsUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const { data } = await api.post("/files/upload", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      // console.log("Upload response:", data);
      toast.success("File uploaded successfully");
    } catch (error: any) {
      console.error("Upload error:", error);
      toast.error(error.response?.data?.message || "Upload failed");
    } finally {
      setIsUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="w-full">
      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-slate-700 border-dashed rounded-xl cursor-pointer bg-slate-800/50 hover:bg-slate-800 hover:border-indigo-500/50 transition-all group">
        <div className="flex flex-col items-center justify-center pt-5 pb-6">
          {isUploading ? (
            <Loader2 className="w-8 h-8 text-indigo-500 animate-spin mb-2" />
          ) : (
            <UploadCloud className="w-8 h-8 text-slate-400 group-hover:text-indigo-400 transition-colors mb-2" />
          )}
          <p className="text-sm text-slate-400 group-hover:text-slate-300">
            <span className="font-semibold text-indigo-400">
              Click to upload
            </span>{" "}
            or drag and drop
          </p>
          <p className="text-xs text-slate-500 mt-1">PDF (MAX. 50MB)</p>
        </div>
        <input
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={handleFileUpload}
          disabled={isUploading}
        />
      </label>
    </div>
  );
}
