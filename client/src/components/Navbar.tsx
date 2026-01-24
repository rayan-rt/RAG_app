"use client";

import api from "@/lib/axios";
import { clsx } from "clsx";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function Navbar() {
  const router = useRouter();

  async function handleSignout() {
    try {
      await api.get("/users/signout");
      toast.success("Signed Out");
      router.push("/signin");
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || "Signout failed");
    }
  }

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="text-xl font-bold bg-linear-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
          RAG
          <span className="text-slate-200"> - CHAT TO AI WITH YOUR DATA</span>
        </div>
        <button
          onClick={handleSignout}
          className={clsx(
            "text-sm font-medium transition-colors duration-200",
            "text-red-600 hover:text-red-400"
          )}
        >
          Signout
        </button>
      </div>
    </nav>
  );
}
