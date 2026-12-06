import { Suspense } from "react";
import HostelApp from "@/components/portal/hostel-app";

export default function HostelPage() {
  return (
    <Suspense fallback={<main className="route-loading">নিবাস খুলছে...</main>}>
      <HostelApp />
    </Suspense>
  );
}
