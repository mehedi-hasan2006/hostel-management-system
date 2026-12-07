import { connection } from "next/server";
import Link from "next/link";
import PortalLayout from "@/components/portal/portal-layout";
import { Notice, PageTitle } from "@/components/portal/shared";
import { Badge, Card, Icon } from "@/components/ui";
import { ApiError, api } from "@/lib/api";

const fieldLabels = {
  id: "আইডি",
  name: "নাম",
  roll: "রোল",
  department: "বিভাগ",
  guardian_name: "অভিভাবকের নাম",
  address: "ঠিকানা",
  phone: "মোবাইল",
  guardian_phone: "অভিভাবকের মোবাইল",
  is_active: "অ্যাকাউন্টের অবস্থা",
  email: "ইমেইল",
  course: "কোর্স",
  room: "রুম",
};

function formatValue(value) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "সক্রিয়" : "নিষ্ক্রিয়";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export default async function StudentDetails({ params }) {
//   await connection();
  const { id } = await params;
  let student = null;
  let errorMessage = "";

  try {
    const response = await api.request(`/students/${encodeURIComponent(id)}`);
    student = response?.student ?? response?.data ?? response;
  } catch (error) {
    errorMessage =
      error instanceof ApiError
        ? error.message
        : "শিক্ষার্থীর বিস্তারিত আনা যায়নি।";
  }

  const name =
    student?.name ||
    `শিক্ষার্থী ${id}`;

  const visibleFields =
    student && typeof student === "object"
      ? Object.entries(student).filter(
          ([key, value]) =>
            ["id", "name", "full_name", "student_name", "roll"].includes(key) ||
            (value !== null && value !== undefined && typeof value !== "object"),
        )
      : [];

  return (
    <PortalLayout pathname="/admin/all-students" role="admin">
      <PageTitle
        eyebrow="শিক্ষার্থী ব্যবস্থাপনা"
        title="শিক্ষার্থী বিস্তারিত"
        action={
          <Link className="button button-outline" href="/admin/all-students">
            <Icon name="chevron" size={16} /> সব শিক্ষার্থী
          </Link>
        }
      />

      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/admin/all-students">শিক্ষার্থীরা</Link>
        <span>/</span>
        <span>{name}</span>
      </nav>

      {errorMessage ? (
        <Notice>{errorMessage}</Notice>
      ) : (
        <div className="detail-grid">
          <Card className="detail-card">
            <div className="profile-header">
              <span className="profile-avatar profile-avatar-large">
                {String(name).slice(0, 2).toUpperCase()}
              </span>
              <div>
                <h2>{name}</h2>
                <p>রোল: {formatValue(student?.roll ?? id)}</p>
              </div>
              {typeof student?.is_active === "boolean" && (
                <Badge tone={student.is_active ? "green" : "neutral"}>
                  {student.is_active ? "সক্রিয়" : "নিষ্ক্রিয়"}
                </Badge>
              )}
            </div>

            <dl className="detail-list">
              {visibleFields.map(([key, value]) => (
                <div key={key}>
                  <dt>{fieldLabels[key] || key.replace(/_/g, " ")}</dt>
                  <dd>{formatValue(value)}</dd>
                </div>
              ))}
            </dl>
          </Card>

          <Card className="detail-side-card">
            <h2>দ্রুত তথ্য</h2>
            <dl className="detail-list">
              <div>
                <dt>রোল</dt>
                <dd>{formatValue(student?.roll ?? id)}</dd>
              </div>
              <div>
                <dt>বিভাগ</dt>
                <dd>{formatValue(student?.department)}</dd>
              </div>
              <div>
                <dt>মোবাইল</dt>
                <dd>{formatValue(student?.phone)}</dd>
              </div>
              <div>
                <dt>অভিভাবকের মোবাইল</dt>
                <dd>{formatValue(student?.guardian_phone)}</dd>
              </div>
            </dl>
          </Card>
        </div>
      )}
    </PortalLayout>
  );
}