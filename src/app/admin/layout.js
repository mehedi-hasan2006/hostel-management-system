import { Suspense } from "react";
import RoleGuard from "@/components/portal/role-guard";

export default function AdminLayout({ children }) {
  return (
    <Suspense fallback={<main className="route-loading">পোর্টাল খুলছে...</main>}>
      <RoleGuard role="admin">{children}</RoleGuard>
    </Suspense>
  );
}
