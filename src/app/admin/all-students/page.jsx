import { connection } from "next/server";
import { ApiError, api } from "@/lib/api";
import PortalLayout from "@/components/portal/portal-layout";
import { Notice, PageTitle } from "@/components/portal/shared";
import { Button, Card, Icon } from "@/components/ui";
import StudentDataTable from "../_components/StudentDataTable";

async function AllStudentsPage() {
  await connection();

  let students = [];
  let errorMessage = "";

  try {
    students = await api.request("/admin/students");
    if (!Array.isArray(students)) {
      throw new Error("The students endpoint did not return an array.");
    }
  } catch (error) {
    errorMessage = error instanceof ApiError
      ? error.message
      : "শিক্ষার্থীর তথ্য আনা যায়নি। API URL, endpoint এবং backend সংযোগ যাচাই করুন।";
  }

  return (
    <PortalLayout pathname="/admin/all-students" role="admin">
      <PageTitle
        eyebrow="হল প্রশাসন"
        title="শিক্ষার্থীরা"
        description="নিবন্ধিত শিক্ষার্থীদের তথ্য ও বর্তমান অবস্থা।"
        action={
          <Button href="/admin/students/new">
            <Icon name="plus" size={16} /> নতুন শিক্ষার্থী
          </Button>
        }
      />
      {errorMessage ? (
        <Notice>{errorMessage}</Notice>
      ) : (
        <Notice tone="success"> {students.length} জন শিক্ষার্থীর তথ্য পাওয়া গেছে</Notice>
      )}
      <Card className="list-card">
        <StudentDataTable data={errorMessage ? [] : students} />
      </Card>
    </PortalLayout>
  );
}

export default AllStudentsPage;
