"use client";

import api from "@/lib/axios";
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2,
  MoreVertical,
  Trash,
} from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export interface IFile {
  _id: string;
  filename: string;
  originalname: string;
  size: number;
  status: "pending" | "processing" | "completed" | "failed";
  createdAt: string;
}

export default function FileList({
  selectedFile,
  onSelectFile,
}: {
  selectedFile: IFile | null;
  onSelectFile: (file: IFile) => void;
}) {
  const [files, setFiles] = useState<IFile[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const deleteFile = async (fileId: string) => {
    try {
      setIsLoading(true);
      const { data } = await api.delete(`/files/${fileId}`);
      toast.success(data.message || "File deleted!");
      setFiles((prev) => prev.filter((f) => f._id !== fileId));
    } catch (error) {
      console.error("Failed to delete file", error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchFiles = async () => {
    try {
      const { data } = await api.get("/files");

      setFiles(data.data.files);
    } catch (error) {
      console.error("Failed to fetch files", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchFiles();
    // Poll every 5 seconds to check for status updates (worker progress)
    const interval = setInterval(fetchFiles, 5000);
    return () => clearInterval(interval);
  }, []);

  function formatSize(bytes: number) {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
  }

  if (isLoading && files.length === 0) {
    return (
      <div className="flex justify-center p-8">
        <Loader2 className="w-6 h-6 animate-spin text-slate-500" />
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">
          Your Files
        </h3>
        <button
          onClick={fetchFiles}
          className="text-xs text-indigo-400 hover:text-indigo-300"
        >
          Refresh
        </button>
      </div>

      {files.length === 0 ? (
        <div className="text-center py-10 text-slate-500 text-sm border border-dashed border-slate-800 rounded-xl">
          No files uploaded yet.
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          {files.map((item) => (
            <div
              key={item._id}
              className={`group flex items-center justify-between p-4 border rounded-xl transition-all ${
                selectedFile?._id === item._id
                  ? "bg-indigo-500/10 border-indigo-500/50"
                  : "bg-slate-900 border-slate-800 hover:border-indigo-500/30 hover:bg-slate-800/80"
              }`}
            >
              <div
                onClick={() => onSelectFile(item)}
                className="flex items-center space-x-4 cursor-pointer grow"
              >
                <div className="p-2.5 bg-indigo-500/10 rounded-lg text-indigo-400 group-hover:text-indigo-300 group-hover:bg-indigo-500/20 transition-colors relative">
                  <FileText className="w-5 h-5" />
                  {item.status === "processing" && (
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                    </span>
                  )}
                  {item.status === "failed" && (
                    <span className="absolute -top-1 -right-1 text-red-500 bg-slate-900 rounded-full">
                      <AlertCircle className="w-4 h-4" />
                    </span>
                  )}
                  {item.status === "completed" && (
                    <span className="absolute -top-1 -right-1 text-emerald-500 bg-slate-900 rounded-full">
                      <CheckCircle2 className="w-4 h-4" />
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors truncate max-w-45">
                    {item.originalname}
                  </p>
                  <div className="flex items-center space-x-2 text-xs text-slate-500">
                    <span>{formatSize(item.size)}</span>
                    <span>•</span>
                    <span
                      className={
                        item.status === "completed"
                          ? "text-emerald-500"
                          : item.status === "processing"
                            ? "text-indigo-400"
                            : item.status === "failed"
                              ? "text-red-400"
                              : "text-slate-500"
                      }
                    >
                      {item.status}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteFile(item._id);
                  }}
                  className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 bg-red-500 rounded-lg transition-colors"
                  title="Delete file"
                >
                  <Trash className="w-4 h-4" />
                </button>
                <button className="text-slate-500 hover:text-slate-300 p-2 hover:bg-slate-700/50 rounded-full transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
