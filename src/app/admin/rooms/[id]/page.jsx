import Link from "next/link";
import PortalLayout from "@/components/portal/portal-layout";
import { Notice, PageTitle, getStatusTone, statusLabel } from "@/components/portal/shared";
import { Badge, Card, Icon } from "@/components/ui";
import { ApiError, api } from "@/lib/api";
import { connection } from "next/server";

export const instant = false;

const fieldLabels = {
  name: "কক্ষের নাম",
  number: "কক্ষ নম্বর",
  room_number: "কক্ষ নম্বর",
  block: "হল",
  hostel_name: "হল",
  building: "বিল্ডিং",
  floor: "তলা",
  capacity: "ধারণক্ষমতা",
  rent_per_seat: "প্রতি আসন ভাড়া",
  occupants: "আবাসিক",
  occupied: "আবাসিক",
  status: "অবস্থা",
  availability: "প্রাপ্যতা",
  room_type: "কক্ষের ধরন",
};

function formatValue(value) {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "boolean") return value ? "হ্যাঁ" : "না";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export default async function RoomDetails({ params }) {
  await connection();
  const { id } = await params;
  let room = null;
  let errorMessage = "";

  try {
    const response = await api.request(`/rooms/${encodeURIComponent(id)}`);
    room = response?.room ?? response?.data ?? response;
  } catch (error) {
    errorMessage =
      error instanceof ApiError
        ? error.message
        : "কক্ষের বিস্তারিত আনা যায়নি। API URL, endpoint এবং backend সংযোগ যাচাই করুন।";
  }

  const name =
    room?.name ??
    room?.number ??
    room?.room_number ??
    `কক্ষ ${id}`;
  const status = room?.status ?? room?.availability ?? "";

  const visibleFields =
    room && typeof room === "object"
      ? Object.entries(room).filter(
          ([key, value]) =>
            !["id", "room_id", "status", "availability"].includes(key) &&
            value !== null &&
            value !== undefined &&
            typeof value !== "object",
        )
      : [];

  return (
    <PortalLayout pathname="/admin/rooms" role="admin">
      <PageTitle
        eyebrow="কক্ষ ব্যবস্থাপনা"
        title="কক্ষের বিস্তারিত"
        description="কক্ষের আসন, অবস্থান ও বর্তমান প্রাপ্যতা দেখুন।"
        action={
          <Link className="button button-outline" href="/admin/rooms">
            <Icon name="chevron" size={16} /> সব কক্ষ
          </Link>
        }
      />

      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/admin/rooms">কক্ষসমূহ</Link>
        <span>/</span>
        <span>{name}</span>
      </nav>

      {errorMessage ? (
        <Notice>{errorMessage}</Notice>
      ) : (
        <div className="room-detail-layout">
          <Card className="room-feature">
            <div className="room-illustration">
              <div className="room-window">
                <span /><span /><span /><span />
              </div>
              <div className="room-bed"><i /><b /></div>
              <div className="room-plant">✳</div>
              <span className="room-art-label">কক্ষের তথ্য</span>
            </div>
            <div className="room-info">
              <div>
                <p className="eyebrow">নির্বাচিত কক্ষ</p>
                <h2>{name}</h2>
                <p>
                  {formatValue(room?.block ?? room?.hostel_name ?? room?.building)}
                </p>
              </div>
              {status && (
                <Badge tone={getStatusTone(status)}>
                  {statusLabel(status)}
                </Badge>
              )}
            </div>
          </Card>

          <Card className="room-facts">
            <p className="eyebrow">কক্ষের তথ্য</p>
            <h2>এক নজরে</h2>
            <dl className="detail-list">
              {visibleFields.map(([key, value]) => (
                <div key={key}>
                  <dt>{fieldLabels[key] || key.replace(/_/g, " ")}</dt>
                  <dd>{formatValue(value)}</dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      )}
    </PortalLayout>
  );
}
