"use client";

import { LandingPage } from "@/components";
import api from "@/lib/axios";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import Navbar from "@/components/Navbar";

export default function Home() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const { data } = await api.get("/users/current-user");
        console.log("data from home route", data);
        setIsLoading(false);
        // router.push("/dashboard");
      } catch (error) {
        console.log("error from home route", error);
        setIsLoading(false);
        router.push("/signin");
      }
    };

    checkAuth();
  }, [router]);

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-surface-darker">
        <Loader2 className="h-8 w-8 animate-spin text-brand-primary" />
      </div>
    );
  }

  return (
    <section>
      <Navbar />
      <LandingPage />
    </section>
  );
}
