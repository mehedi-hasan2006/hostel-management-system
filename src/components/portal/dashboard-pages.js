import { AppLink, PageTitle } from "@/components/portal/shared";
import { Badge, Button, Card, Icon } from "@/components/ui";
import { records } from "@/lib/mock-data";

function StatCard({ label, value, note, icon, tone, trend }) {
  return (
    <Card className="stat-card">
      <div className="stat-top">
        <span>{label}</span>
        <span className={`stat-icon stat-${tone}`}>
          <Icon name={icon} size={18} />
        </span>
      </div>
      <div className="stat-value">{value}</div>
      <div className="stat-note">
        <span className="stat-trend">{trend}</span> {note}
      </div>
    </Card>
  );
}

function MiniBars() {
  const heights = [34, 48, 41, 58, 45, 70, 53, 65, 48, 78, 62, 88];
  return (
    <div className="mini-bars" aria-label="গত বারো মাসে আসন পূরণের প্রবণতা">
      {heights.map((height, index) => (
        <span
          key={index}
          style={{ height: `${height}%` }}
          className={index === 11 ? "bar-current" : ""}
        />
      ))}
    </div>
  );
}

export function AdminDashboard({ DataTableComponent }) {
  return (
    <>
      <PageTitle
        eyebrow="হল প্রশাসন · আজকের সারসংক্ষেপ"
        title="স্বাগতম, আবদুল করিম ✳"
        description="আপনার হলের আজকের কার্যক্রম ও জরুরি আপডেট এক নজরে।"
        action={
          <Button href="/admin/students/new">
            <Icon name="plus" size={16} /> শিক্ষার্থী যোগ করুন
          </Button>
        }
      />
      <div className="preview-strip">
        <span className="preview-strip-icon">i</span>
        <span>
          <strong>প্রিভিউ মোড।</strong> নমুনা তথ্য দেখানো হচ্ছে; পরিবর্তন
          ব্যাকএন্ডে পাঠানো হচ্ছে না।
        </span>
        <AppLink href="/admin/login">
          API-র জন্য তথ্য <Icon name="arrow" size={13} />
        </AppLink>
      </div>
      <div className="stats-grid">
        <StatCard
          label="মোট আবাসিক"
          value="২৪৮"
          note="গত সেমিস্টারের তুলনায়"
          trend="+১২%"
          icon="people"
          tone="sage"
        />
        <StatCard
          label="আসন পূর্ণ"
          value="৮৬%"
          note="মোট ২৮৮টি আসনের মধ্যে"
          trend="+৪%"
          icon="bed"
          tone="peach"
        />
        <StatCard
          label="চলমান অভিযোগ"
          value="১২"
          note="৪টি জরুরি অনুরোধ"
          trend="৩টি নতুন"
          icon="message"
          tone="lavender"
        />
        <StatCard
          label="নতুন আবেদন"
          value="১৮"
          note="পর্যালোচনার অপেক্ষায়"
          trend="আবেদন দেখুন"
          icon="clipboard"
          tone="blue"
        />
      </div>
      <div className="dashboard-grid">
        <Card className="occupancy-card">
          <div className="card-heading">
            <div>
              <p className="eyebrow">হলের সার্বিক চিত্র</p>
              <h2>আসন ব্যবস্থাপনা</h2>
            </div>
            <button className="select-chip">
              এই সেমিস্টার <span>⌄</span>
            </button>
          </div>
          <div className="occupancy-numbers">
            <strong>
              ৮৬<span>%</span>
            </strong>
            <div>
              <Badge tone="green">↗ ৪.২%</Badge>
              <small>আগের সেমিস্টারের তুলনায়</small>
            </div>
          </div>
          <MiniBars />
          <div className="chart-labels">
            <span>জুন</span>
            <span>জুলা</span>
            <span>আগ</span>
            <span>সেপ</span>
            <span>অক্টো</span>
            <span>নভে</span>
            <span>ডিসে</span>
            <span>জানু</span>
            <span>ফেব্রু</span>
            <span>মার্চ</span>
            <span>এপ্রি</span>
            <span>মে</span>
          </div>
        </Card>
        <Card className="attention-card">
          <div className="card-heading">
            <div>
              <p className="eyebrow">আপনার করণীয়</p>
              <h2>যেসব বিষয়ে নজর দিন</h2>
            </div>
            <AppLink href="/admin/complaints" className="subtle-link">
              সব দেখুন <Icon name="chevron" size={14} />
            </AppLink>
          </div>
          <div className="attention-list">
            <AppLink
              href="/admin/registrations/g-01"
              className="attention-item"
            >
              <span className="attention-icon attention-peach">
                <Icon name="clipboard" size={17} />
              </span>
              <span className="attention-text">
                <strong>আবেদন পর্যালোচনা</strong>
                <small>১৮ জন শিক্ষার্থী অপেক্ষায়</small>
              </span>
              <Badge tone="amber">১৮</Badge>
            </AppLink>
            <AppLink href="/admin/complaints/h-02" className="attention-item">
              <span className="attention-icon attention-blue">
                <Icon name="message" size={17} />
              </span>
              <span className="attention-text">
                <strong>নতুন অভিযোগ</strong>
                <small>৪টি অনুরোধের জবাব বাকি</small>
              </span>
              <Badge tone="amber">৪</Badge>
            </AppLink>
            <AppLink href="/admin/rooms" className="attention-item">
              <span className="attention-icon attention-sage">
                <Icon name="bed" size={17} />
              </span>
              <span className="attention-text">
                <strong>খালি আসন</strong>
                <small>৬টি আসন বরাদ্দের জন্য প্রস্তুত</small>
              </span>
              <Badge tone="green">৬</Badge>
            </AppLink>
          </div>
        </Card>
      </div>
      <Card className="table-card">
        <div className="card-heading table-heading">
          <div>
            <p className="eyebrow">সাম্প্রতিক নিবন্ধন</p>
            <h2>নতুন শিক্ষার্থীরা</h2>
          </div>
          <Button href="/admin/students" variant="outline">
            সব শিক্ষার্থী <Icon name="chevron" size={14} />
          </Button>
        </div>
        <DataTableComponent
          type="students"
          data={records.students.slice(0, 3)}
          role="admin"
          compact
        />
      </Card>
    </>
  );
}

export function StudentDashboard() {
  return (
    <>
      <PageTitle
        eyebrow="শিক্ষার্থী পোর্টাল · আপনার আবাসন"
        title="স্বাগতম, নুসরাত ✳"
        description="হলের প্রয়োজনীয় তথ্য ও সেবাগুলো এক নজরে দেখে নিন।"
        action={
          <Button href="/student/complaints/new">
            <Icon name="plus" size={16} /> অভিযোগ জানান
          </Button>
        }
      />
      <div className="preview-strip">
        <span className="preview-strip-icon">i</span>
        <span>
          <strong>প্রিভিউ মোড।</strong> এই শিক্ষার্থী প্রোফাইলটি কোনো
          অ্যাকাউন্টের সঙ্গে যুক্ত নয়।
        </span>
        <AppLink href="/student/login">
          ইন্টিগ্রেশন তথ্য <Icon name="arrow" size={13} />
        </AppLink>
      </div>
      <div className="student-welcome">
        <div>
          <p className="eyebrow">আপনার ক্যাম্পাস নিবাস</p>
          <h2>শহীদ মিনার হল · কক্ষ ২০৪</h2>
          <p>পড়াশোনা, বিশ্রাম আর নতুন স্বপ্নের আপন ঠিকানা।</p>
          <Button href="/student/room" variant="dark">
            আমার কক্ষ দেখুন <Icon name="chevron" size={14} />
          </Button>
        </div>
        <div className="welcome-illustration">
          <div className="welcome-sun" />
          <div className="welcome-window">
            <span />
            <span />
            <span />
            <span />
          </div>
          <div className="welcome-plant">✳</div>
          <div className="welcome-chair" />
        </div>
        <div className="welcome-stamp">
          আমার
          <br />
          নিবাস
          <br />
          <span>✳</span>
        </div>
      </div>
      <div className="stats-grid student-stats">
        <StatCard
          label="আমার কক্ষ"
          value="২০৪"
          note="শহীদ মিনার হল · ২য় তলা"
          icon="bed"
          tone="sage"
        />
        <StatCard
          label="আবাসন আবেদন"
          value="অনুমোদিত"
          note="১২ মে অনুমোদিত"
          icon="clipboard"
          tone="peach"
        />
        <StatCard
          label="আমার অভিযোগ"
          value="১টি চলমান"
          note="পড়ার কক্ষের আলো"
          icon="message"
          tone="lavender"
        />
      </div>
      <div className="student-bottom-grid">
        <Card className="updates-card">
          <div className="card-heading">
            <div>
              <p className="eyebrow">হল প্রশাসনের বার্তা</p>
              <h2>জেনে রাখুন</h2>
            </div>
            <span className="update-date">আজকের আপডেট</span>
          </div>
          <div className="update-message">
            <span className="update-bullet" />
            <div>
              <strong>রাত ১০টা থেকে নীরব সময়</strong>
              <p>
                রাত ১০টার পর কমন স্পেসে শব্দ কম রাখার অনুরোধ রইল। সবার সহযোগিতার
                জন্য ধন্যবাদ।
              </p>
              <small>হল প্রশাসন · ২ ঘণ্টা আগে</small>
            </div>
          </div>
        </Card>
        <Card className="quicklinks-card">
          <p className="eyebrow">আপনার পাশে আছি</p>
          <h2>কীভাবে সাহায্য করতে পারি?</h2>
          <AppLink href="/student/complaints/new" className="quick-link">
            <span className="quick-link-icon peach-icon">
              <Icon name="message" size={17} />
            </span>
            <span>
              <strong>কিছু মেরামত দরকার?</strong>
              <small>হল প্রশাসনকে সমস্যাটি জানান</small>
            </span>
            <Icon name="chevron" size={16} />
          </AppLink>
          <AppLink href="/student/feedback/new" className="quick-link">
            <span className="quick-link-icon sage-icon">
              <Icon name="star" size={17} />
            </span>
            <span>
              <strong>আপনার মতামত জানান</strong>
              <small>আপনার মতামতে হল হবে আরও ভালো</small>
            </span>
            <Icon name="chevron" size={16} />
          </AppLink>
        </Card>
      </div>
    </>
  );
}
