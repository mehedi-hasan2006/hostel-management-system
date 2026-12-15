import PortalLayout from "@/components/portal/portal-layout";
import { Notice, PageTitle } from "@/components/portal/shared";
import { Button, Card, Icon } from "@/components/ui";
import { api, ApiError } from "@/lib/api";
import { Badge } from "@/components/ui";
import { getStatusTone, statusLabel } from "@/components/portal/shared";
import Link from "next/link";
import { connection } from "next/server";

export const instant = false;

async function Rooms() {
  await connection();
  let rooms = [];
  let errorMessage = "";

  try {
    const response = await api.request("admin/rooms");
    rooms = Array.isArray(response) ? response : response?.data;
    if (!Array.isArray(rooms)) {
      throw new Error("The rooms endpoint did not return an array.");
    }
  } catch (error) {
    errorMessage =
      error instanceof ApiError ? error.message : "কক্ষের তথ্য আনা যায়নি।";
  }

  return (
    <PortalLayout pathname="/admin/rooms" role="admin">
      <PageTitle
        eyebrow="হল প্রশাসন"
        title="কক্ষ"
        description="নিবন্ধিত কক্ষের তথ্য ও বর্তমান অবস্থা।"
        action={
          <Button href="/admin/rooms/new">
            <Icon name="plus" size={16} /> নতুন কক্ষ
          </Button>
        }
      />
      {errorMessage ? (
        <Notice>{errorMessage}</Notice>
      ) : (
        <Notice tone="success">
          {rooms.length}টি কক্ষের তথ্য পাওয়া গেছে
        </Notice>
      )}
      <Card className="list-card">
        {rooms.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">
              <Icon name="bed" size={22} />
            </span>
            <h3>কোনো কক্ষ পাওয়া যায়নি</h3>
            
          </div>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>কক্ষ</th>
                  <th>হল</th>
                  <th>ধারণক্ষমতা</th>
                  <th>প্রতি আসন ভাড়া</th>
                  <th>আবাসিক</th>
                  <th>প্রাপ্যতা</th>
                  <th aria-label="বিস্তারিত" />
                </tr>
              </thead>
              <tbody>
                {rooms.map((room, index) => {
                  const identifier = room.id ?? room.room_id ?? room.number ?? room.name;
                  const status = room.status ?? room.availability ?? "";
                  return (
                    <tr key={identifier ?? index}>
                      <td>
                        {identifier ? (
                          <Link
                            className="table-primary"
                            href={`/admin/rooms/${encodeURIComponent(identifier)}`}
                          >
                            {room.name ?? room.number ?? room.room_number ?? "কক্ষ"}
                          </Link>
                        ) : (
                          room.name ?? room.number ?? room.room_number ?? "—"
                        )}
                      </td>
                      <td>{room.block ?? room.hostel_name ?? room.building ?? "—"}</td>
                      <td>{room.capacity ?? "—"}</td>
                      <td>{room.rent_per_seat ? `${room.rent_per_seat} টাকা` : "—"}</td>
                      <td>{room.occupants ?? room.occupied ?? "—"}</td>
                      <td>
                        {status ? (
                          <Badge tone={getStatusTone(status)}>
                            {statusLabel(status)}
                          </Badge>
                        ) : (
                          "—"
                        )}
                      </td>
                      <td className="table-action">
                        {identifier && (
                          <Link
                            className="row-action"
                            href={`/admin/rooms/${encodeURIComponent(identifier)}`}
                            aria-label="কক্ষের বিস্তারিত দেখুন"
                          >
                            <Icon name="chevron" size={15} />
                          </Link>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        <div className="list-footer">
          <span>
            <strong>{rooms.length}</strong>টি কক্ষ
          </span>
          <span>লাইভ API তথ্য</span>
        </div>
      </Card>
    </PortalLayout>
  );
}

export default Rooms;
