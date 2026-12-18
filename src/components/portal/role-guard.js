"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  API_FORBIDDEN_EVENT,
  API_UNAUTHORIZED_EVENT,
  hasApiAccessToken,
} from "@/lib/api";

export default function RoleGuard({ role, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const loginPath = `/${role}/login`;
  const isPublicRoute =
    pathname === loginPath ||
    (role === "admin" && pathname === "/admin/forgot-password");
  const hasSession = hasApiAccessToken();

  useEffect(() => {
    if (!isPublicRoute && !hasSession) {
      router.replace(loginPath);
    }
  }, [hasSession, isPublicRoute, loginPath, router]);

  useEffect(() => {
    function handleExpiredSession() {
      router.replace("/session-expired");
    }
    function handleUnauthorizedRole() {
      router.replace("/unauthorized");
    }

    window.addEventListener(API_UNAUTHORIZED_EVENT, handleExpiredSession);
    window.addEventListener(API_FORBIDDEN_EVENT, handleUnauthorizedRole);
    return () => {
      window.removeEventListener(API_UNAUTHORIZED_EVENT, handleExpiredSession);
      window.removeEventListener(API_FORBIDDEN_EVENT, handleUnauthorizedRole);
    };
  }, [router]);

  if (isPublicRoute || hasSession) return children;

  return (
    <main className="route-loading" role="status">
      লগইন পৃষ্ঠায় নেওয়া হচ্ছে...
    </main>
  );
}
