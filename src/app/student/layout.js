import { Suspense } from "react";
import RoleGuard from "@/components/portal/role-guard";

export default function StudentLayout({ children }) {
  return (
    <Suspense fallback={<main className="route-loading">পোর্টাল খুলছে...</main>}>
      <RoleGuard role="student">{children}</RoleGuard>
    </Suspense>
  );
}
