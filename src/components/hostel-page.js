import { Suspense } from "react";
import HostelApp from "@/components/hostel-app";

export default function HostelPage() {
  return (
    <Suspense fallback={<main className="route-loading">Opening Haven...</main>}>
      <HostelApp />
    </Suspense>
  );
}
