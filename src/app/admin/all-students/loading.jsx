import { Card } from "@/components/ui";

export default function AllStudentsLoading() {
  return (
    <main className="portal-content" aria-busy="true" aria-label="শিক্ষার্থীর তথ্য লোড হচ্ছে">
      <Card className="list-card">
        <p role="status">শিক্ষার্থীর তথ্য লোড হচ্ছে...</p>
      </Card>
    </main>
  );
}
