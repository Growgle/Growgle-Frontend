"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AuthProvider } from "@/app/providers";
import { verifyToken, refreshToken } from "@/lib/services/authApi";
import Header from "./Header";
import Footer from "./Footer";

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const isAuth = pathname.startsWith("/auth/");
  const isChat = pathname.startsWith("/explore");

  useEffect(() => {
    let cancelled = false;

    function cacheUser(data) {
      if (cancelled || !data) return;
      setUserName(data.name || "");
      setUserEmail(data.email || "");
      if (data.name) localStorage.setItem("userName", data.name);
      if (data.email) localStorage.setItem("userEmail", data.email);
    }

    cacheUser({
      name: localStorage.getItem("userName"),
      email: localStorage.getItem("userEmail"),
    });

    async function resolveUser() {
      try {
        const response = await verifyToken({});
        cacheUser(response?.data?.data);
      } catch {
        try {
          const response = await refreshToken();
          const token = response?.data?.token;
          if (token && !cancelled) {
            localStorage.setItem("accessToken", token);
            const verified = await verifyToken({});
            cacheUser(verified?.data?.data);
          }
        } catch {}
      }
    }

    resolveUser();
    return () => { cancelled = true; };
  }, [pathname]);

  return (
    <AuthProvider>
      <div className={isChat ? "flex h-dvh flex-col overflow-hidden" : "relative flex min-h-screen flex-col"}>
        {!isAuth && <Header name={userName} email={userEmail} />}
        <main id="main-content" className={isChat ? "flex min-h-0 flex-1 flex-col overflow-hidden" : "min-w-0 flex-1"}>
          {children}
        </main>
        {!isAuth && !isChat && <Footer />}
      </div>
    </AuthProvider>
  );
}
