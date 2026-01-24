"use client";

import api from "@/lib/axios";
import { useRouter } from "next/navigation";
import { FormEvent, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { User } from "../../types";

export default function SecretsInput() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [userData, setUserData] = useState<Partial<User>>({});
  const [isGrokLoading, setIsGrokLoading] = useState(false);
  const [isCohereLoading, setIsCohereLoading] = useState(false);
  const [showGrokKey, setShowGrokKey] = useState(false);
  const [showCohereKey, setShowCohereKey] = useState(false);

  useEffect(() => {
    const getCurrUser = async () => {
      try {
        const { data } = await api.get("/users/current-user");
        setUserData(data.data);
      } catch (error) {
        console.error("Auth check failed", error);
        router.push("/signin");
      } finally {
        setIsLoading(false);
      }
    };
    getCurrUser();
  }, [router]);

  async function handleKeySubmit(type: "grok" | "cohere", e: FormEvent) {
    e.preventDefault();
    const endpoint =
      type === "grok" ? "/dashboard/grok-api-key" : "/dashboard/cohere-api-key";
    const keyPayload =
      type === "grok"
        ? { grokAPIKey: userData.grokAPIKey }
        : { cohereAPIKey: userData.cohereAPIKey };

    const setLoading = type === "grok" ? setIsGrokLoading : setIsCohereLoading;

    setLoading(true);
    try {
      await api.post(endpoint, keyPayload);
      toast.success(`${type === "grok" ? "Grok" : "Cohere"} API Key saved!`);
      // Refresh user data to confirm backend state if needed, or just rely on local optimism
    } catch (error: any) {
      console.error(error);
      toast.error(error.response?.data?.message || "Failed to save key");
    } finally {
      setLoading(false);
    }
  }

  if (isLoading) {
    return (
      <div className="text-center text-slate-400 py-4">Loading keys...</div>
    );
  }

  return (
    <div className="flex flex-col gap-4 mb-6">
      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
          Grok API Key
        </label>
        <form
          onSubmit={(e) => handleKeySubmit("grok", e)}
          className="flex gap-2"
        >
          <input
            type="password"
            value={userData.grokAPIKey || ""}
            onChange={(e) =>
              setUserData({ ...userData, grokAPIKey: e.target.value })
            }
            placeholder="Enter Grok Key..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder:text-slate-600"
          />
          <button
            type="submit"
            disabled={isGrokLoading}
            className="px-3 py-2 bg-indigo-600/10 text-indigo-400 hover:bg-indigo-600/20 hover:text-indigo-300 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
          >
            {isGrokLoading ? "..." : "Save"}
          </button>
        </form>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
          Cohere API Key
        </label>
        <form
          onSubmit={(e) => handleKeySubmit("cohere", e)}
          className="flex gap-2"
        >
          <input
            type="password"
            value={userData.cohereAPIKey || ""}
            onChange={(e) =>
              setUserData({ ...userData, cohereAPIKey: e.target.value })
            }
            placeholder="Enter Cohere Key..."
            className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-200 focus:outline-none focus:ring-1 focus:ring-teal-500 placeholder:text-slate-600"
          />
          <button
            type="submit"
            disabled={isCohereLoading}
            className="px-3 py-2 bg-teal-600/10 text-teal-400 hover:bg-teal-600/20 hover:text-teal-300 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
          >
            {isCohereLoading ? "..." : "Save"}
          </button>
        </form>
      </div>
    </div>
  );
}
