import { AppLink, PageTitle } from "@/components/portal/shared";
import { Badge, Button, Card, Icon } from "@/components/ui";

function StatCard({ label, value, note, icon, tone }) {
  return (
    <Card className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <span className={`stat-icon stat-${tone}`}>
          <Icon name={icon} size={18} />
        </span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-note">{note}</div>
    </Card>
  );
}

export function AdminDashboard({ students = [], rooms = [], DataTableComponent }) {
  const occupiedRooms = rooms.filter((room) => room.status === "Occupied").length;
  const availableRooms = rooms.filter((room) =>
    ["Available", "available"].includes(room.status),
  ).length;
  const totalCapacity = rooms.reduce(
    (sum, room) => sum + (Number(room.capacity) || 0),
    0,
  );
  const recentStudents = students.slice(0, 5).map((student) => ({
    id: student.roll ?? student.id,
    name: student.name,
    roll: student.roll,
    department: student.department,
    phone: student.phone,
    is_active: student.is_active,
  }));

  return (
    <>
      <PageTitle
        eyebrow="হল প্রশাসন · লাইভ সারসংক্ষেপ"
        title="প্রশাসনিক ড্যাশবোর্ড"
        description="শিক্ষার্থী ও কক্ষের বর্তমান তথ্য এক নজরে দেখুন।"
        action={
          <Button href="/admin/all-students">
            <Icon name="people" size={16} /> শিক্ষার্থী দেখুন
          </Button>
        }
      />
      <div className="stats-grid">
        <StatCard
          label="মোট শিক্ষার্থী"
          value={String(students.length)}
          note="লাইভ student API"
          icon="people"
          tone="sage"
        />
        <StatCard
          label="মোট কক্ষ"
          value={String(rooms.length)}
          note={`${totalCapacity}টি আসন`}
          icon="bed"
          tone="peach"
        />
        <StatCard
          label="খালি কক্ষ"
          value={String(availableRooms)}
          note="বর্তমান availability"
          icon="check"
          tone="lavender"
        />
        <StatCard
          label="পূর্ণ কক্ষ"
          value={String(occupiedRooms)}
          note="লাইভ room status"
          icon="clipboard"
          tone="blue"
        />
      </div>

      <div className="dashboard-grid">
        <Card className="occupancy-card">
          <div className="card-heading">
            <div>
              <p className="eyebrow">কক্ষ ব্যবস্থাপনা</p>
              <h2>লাইভ কক্ষ অবস্থা</h2>
            </div>
          </div>
          <div className="occupancy-numbers">
            <strong>{rooms.length}</strong>
            <div>
              <Badge tone="green">{availableRooms}টি খালি</Badge>
              <small>মোট {totalCapacity}টি আসন</small>
            </div>
          </div>
          <div className="attention-list">
            {rooms.slice(0, 5).map((room) => (
              <AppLink
                key={room.id ?? room.room_number}
                href={`/admin/rooms/${encodeURIComponent(room.id ?? room.room_number)}`}
                className="attention-item"
              >
                <span className="attention-icon attention-sage">
                  <Icon name="bed" size={17} />
                </span>
                <span className="attention-text">
                  <strong>কক্ষ {room.room_number ?? room.name ?? "—"}</strong>
                  <small>{room.capacity ?? "—"}টি আসন · ভাড়া {room.rent_per_seat ?? "—"}</small>
                </span>
                <Badge tone={room.status === "Available" ? "green" : "amber"}>
                  {room.status ?? "—"}
                </Badge>
              </AppLink>
            ))}
          </div>
        </Card>

        <Card className="attention-card">
          <div className="card-heading">
            <div>
              <p className="eyebrow">দ্রুত কাজ</p>
              <h2>প্রশাসনিক শর্টকাট</h2>
            </div>
          </div>
          <div className="attention-list">
            <AppLink href="/admin/all-students" className="attention-item">
              <span className="attention-icon attention-blue"><Icon name="people" size={17} /></span>
              <span className="attention-text"><strong>শিক্ষার্থী ব্যবস্থাপনা</strong><small>লাইভ তালিকা ও বিস্তারিত</small></span>
              <Icon name="chevron" size={14} />
            </AppLink>
            <AppLink href="/admin/rooms" className="attention-item">
              <span className="attention-icon attention-sage"><Icon name="bed" size={17} /></span>
              <span className="attention-text"><strong>কক্ষ ব্যবস্থাপনা</strong><small>তালিকা ও নতুন কক্ষ</small></span>
              <Icon name="chevron" size={14} />
            </AppLink>
            <AppLink href="/admin/rooms/new" className="attention-item">
              <span className="attention-icon attention-peach"><Icon name="plus" size={17} /></span>
              <span className="attention-text"><strong>নতুন কক্ষ যোগ</strong><small>Room API দিয়ে তৈরি</small></span>
              <Icon name="chevron" size={14} />
            </AppLink>
          </div>
        </Card>
      </div>

      <Card className="table-card">
        <div className="card-heading table-heading">
          <div>
            <p className="eyebrow">লাইভ তথ্য</p>
            <h2>সাম্প্রতিক শিক্ষার্থীরা</h2>
          </div>
          <Button href="/admin/all-students" variant="outline">
            সব শিক্ষার্থী <Icon name="chevron" size={14} />
          </Button>
        </div>
        {recentStudents.length > 0 && DataTableComponent ? (
          <DataTableComponent
            type="students"
            data={recentStudents}
            role="admin"
            compact
          />
        ) : (
          <div className="empty-state">
            <h3>কোনো শিক্ষার্থী পাওয়া যায়নি</h3>
            <p>Backend থেকে লাইভ student data না এলে এখানে তথ্য দেখাবে না।</p>
          </div>
        )}
      </Card>
    </>
  );
}

export function StudentDashboard({ profile = null, profileError = "" }) {
  const name = profile?.name || "শিক্ষার্থী";
  const roll = profile?.roll;
  const department = profile?.department;

  return (
    <>
      <PageTitle
        eyebrow="শিক্ষার্থী পোর্টাল · ব্যক্তিগত সারসংক্ষেপ"
        title={`স্বাগতম, ${name}`}
        description="আপনার নিবন্ধিত তথ্য ও আবাসন সেবা এক নজরে দেখুন।"
        action={
          <Button href="/student/profile" variant="outline">
            <Icon name="people" size={16} /> প্রোফাইল
          </Button>
        }
      />
      <div className="student-welcome">
        <div>
          <p className="eyebrow">লাইভ profile তথ্য</p>
          <h2>{department || "বিভাগ উপলভ্য নয়"}</h2>
          <p>{profileError || (roll ? `রোল: ${roll}` : "রোল API থেকে পাওয়া যাবে")}</p>
          <Button href="/student/profile" variant="dark">
            প্রোফাইল দেখুন <Icon name="chevron" size={14} />
          </Button>
        </div>
        <div className="welcome-illustration">
          <div className="welcome-sun" />
          <div className="welcome-window"><span /><span /><span /><span /></div>
          <div className="welcome-plant">✳</div>
          <div className="welcome-chair" />
        </div>
      </div>
      <div className="stats-grid student-stats">
        <StatCard
          label="রোল"
          value={roll ? String(roll) : "—"}
          note={department || "Department নয়"}
          icon="clipboard"
          tone="sage"
        />
        <StatCard
          label="অ্যাকাউন্ট"
          value={profile?.is_active === false ? "নিষ্ক্রিয়" : profile ? "সক্রিয়" : "লগইন প্রয়োজন"}
          note="লাইভ profile status"
          icon="people"
          tone="peach"
        />
        <StatCard
          label="আমার কক্ষ"
          value="—"
          note="কক্ষ API contract পাওয়া যায়নি"
          icon="bed"
          tone="lavender"
        />
      </div>
      <div className="student-bottom-grid">
        <Card className="updates-card">
          <div className="card-heading">
            <div><p className="eyebrow">সেবা</p><h2>লাইভ সুবিধা</h2></div>
          </div>
          <div className="update-message">
            <span className="update-bullet" />
            <div>
              <strong>কক্ষ ও সেবার তথ্য</strong>
              <p>কক্ষ, অভিযোগ এবং মতামত API যুক্ত হলে সেগুলো এখানে লাইভ দেখা যাবে।</p>
            </div>
          </div>
        </Card>
        <Card className="quicklinks-card">
          <p className="eyebrow">দ্রুত পথ</p>
          <h2>শিক্ষার্থী সেবা</h2>
          <AppLink href="/student/profile" className="quick-link">
            <span className="quick-link-icon sage-icon"><Icon name="people" size={17} /></span>
            <span><strong>আমার প্রোফাইল</strong><small>লাইভ account তথ্য</small></span>
            <Icon name="chevron" size={16} />
          </AppLink>
          <AppLink href="/student/room" className="quick-link">
            <span className="quick-link-icon peach-icon"><Icon name="bed" size={17} /></span>
            <span><strong>আমার কক্ষ</strong><small>Assignment API প্রয়োজন</small></span>
            <Icon name="chevron" size={16} />
          </AppLink>
        </Card>
      </div>
    </>
  );
}
