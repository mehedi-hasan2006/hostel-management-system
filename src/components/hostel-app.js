"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { navItems, records, sectionConfig, studentComplaints } from "@/lib/mock-data";
import { Badge, Button, Card, Field, Icon, SelectField } from "@/components/ui";

const labelize = (value) =>
  value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
const noRecords = [];

function Logo({ light = false }) {
  return (
    <Link href="/" className={`brand ${light ? "brand-light" : ""}`}>
      <span className="brand-mark"><Icon name="bed" size={19} /></span>
      <span>haven<span className="brand-period">.</span></span>
    </Link>
  );
}

function getStatusTone(status = "") {
  const value = status.toLowerCase();
  if (["active", "approved", "resolved", "reviewed", "available"].includes(value)) return "green";
  if (["pending", "open", "new", "review"].includes(value)) return "amber";
  if (value.includes("progress") || value === "occupied") return "blue";
  return "neutral";
}

function AppLink({ href, children, className = "" }) {
  return <Link href={href} className={className}>{children}</Link>;
}

function Notice({ children, tone = "info" }) {
  return <div className={`notice notice-${tone}`} role="status">{children}</div>;
}

function PageTitle({ eyebrow, title, description, action }) {
  return (
    <div className="page-title-row">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {description && <p className="page-description">{description}</p>}
      </div>
      {action}
    </div>
  );
}

function PublicLanding() {
  return (
    <main className="landing">
      <header className="landing-nav">
        <Logo />
        <nav aria-label="Main navigation">
          <a href="#why-haven">Why Haven</a>
          <a href="#for-everyone">For everyone</a>
        </nav>
        <div className="landing-actions">
          <AppLink href="/student/login" className="nav-login">Log in</AppLink>
          <Button href="/auth/register" className="nav-cta">Get started <Icon name="chevron" size={15} /></Button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="hero-tag"><span className="tag-dot" /> A better kind of hostel experience</div>
          <h1>Good days start<br />with <span>a place</span><br />to belong.</h1>
          <p>One thoughtful space for the people who make hostel life feel like home — from the first application to the last goodnight.</p>
          <div className="hero-actions">
            <Button href="/auth/register" className="button-large">Explore student portal <Icon name="chevron" size={17} /></Button>
            <Button href="/admin/login" variant="text">Admin sign in <Icon name="arrow" size={15} /></Button>
          </div>
          <div className="hero-social">
            <div className="avatar-stack"><span>AR</span><span>SH</span><span>NK</span><span>+2k</span></div>
            <div><strong>Made for campus life</strong><small>Every detail, a little more human.</small></div>
          </div>
        </div>
        <div className="hero-art" aria-label="Illustration of a welcoming student residence">
          <div className="art-sun" />
          <div className="art-building">
            <div className="building-roof" />
            <div className="building-face">
              <span className="window window-one" /><span className="window window-two" />
              <span className="window window-three" /><span className="window window-four" />
              <span className="building-door" />
            </div>
          </div>
          <div className="art-tree tree-left"><i /><b /></div>
          <div className="art-tree tree-right"><i /><b /></div>
          <div className="art-path" />
          <div className="floating-note note-top"><span className="note-icon"><Icon name="check" size={16} /></span><span><strong>Room confirmed</strong><small>You&apos;re all set, Ariana!</small></span></div>
          <div className="floating-note note-bottom"><span className="weather-sun">☀</span><span><strong>Feels like home</strong><small>Maple House · Room 204</small></span></div>
          <div className="art-caption">a little room to grow <span>✳</span></div>
        </div>
      </section>

      <section className="landing-strip" id="why-haven">
        <p>MORE THAN FOUR WALLS</p>
        <div className="strip-line" />
        <span>A good place changes everything.</span>
      </section>

      <section className="features" id="for-everyone">
        <div className="feature-intro">
          <p className="eyebrow">The whole picture, in one place</p>
          <h2>Less paperwork.<br /><span>More people.</span></h2>
        </div>
        <div className="feature-card"><span className="feature-icon feature-peach"><Icon name="people" /></span><h3>For the people who live here</h3><p>Keep your room details, requests, and updates close at hand.</p><AppLink href="/student/login">Student portal <Icon name="arrow" size={14} /></AppLink></div>
        <div className="feature-card"><span className="feature-icon feature-sage"><Icon name="grid" /></span><h3>For the people who care</h3><p>Manage rooms, registrations, and student needs with ease.</p><AppLink href="/admin/login">Admin workspace <Icon name="arrow" size={14} /></AppLink></div>
      </section>
      <footer className="landing-footer"><Logo /><span>Thoughtful hostel living, together.</span><span>© 2025 Haven. A campus home.</span></footer>
    </main>
  );
}

function AuthPage({ type, role, notice, setNotice }) {
  const isRegister = type === "register";
  const isForgot = type === "forgot-password";
  const isChange = type === "change-password";
  const heading = isRegister ? "Make yourself at home." : isForgot ? "Forgot your password?" : isChange ? "A fresh start." : "Welcome back.";
  const subheading = isRegister
    ? "Create your student account to get started."
    : isForgot
      ? "No worries. Enter your email and we’ll help you get back in."
      : isChange
        ? "Choose a new password for your account."
        : `Sign in to your ${role === "admin" ? "admin workspace" : "student portal"}.`;

  function submit(event) {
    event.preventDefault();
    const password = event.currentTarget.elements.namedItem("password");
    const confirmPassword = event.currentTarget.elements.namedItem("confirmPassword");
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setCustomValidity("Passwords do not match.");
      confirmPassword.reportValidity();
      confirmPassword.addEventListener("input", () => confirmPassword.setCustomValidity(""), { once: true });
      return;
    }
    setNotice(
      isForgot
        ? "Your request is ready. Password recovery will be connected when the backend contract is available."
        : isRegister
          ? "Your details look good. Account creation is a preview until the registration API is connected."
          : isChange
            ? "Your password form is valid. Password updates are not sent in preview mode."
            : "Your sign-in form is valid. Authentication is not connected in preview mode.",
    );
  }

  return (
    <main className="auth-page">
      <div className="auth-visual">
        <Logo light />
        <div className="auth-visual-copy">
          <span className="auth-kicker"><span className="tag-dot" /> A place to belong</span>
          <h2>Everything<br />feels better<br /><span>when you’re home.</span></h2>
          <p>A simpler way to make campus living feel a little more like your own.</p>
        </div>
        <div className="auth-art-shape"><div className="shape-building"><span /><span /><span /><span /></div><div className="shape-plant">✳</div></div>
        <span className="auth-footnote">HAVEN · A CAMPUS HOME</span>
      </div>
      <div className="auth-panel">
        {role !== "admin" && <div className="auth-panel-top"><span>{isRegister ? "Already have an account?" : "New to Haven?"}</span><AppLink href={isRegister ? "/student/login" : "/auth/register"}>{isRegister ? "Sign in" : "Create account"}</AppLink></div>}
        <div className="auth-form-wrap">
          <AppLink href="/" className="back-home"><span>←</span> Back to home</AppLink>
          <p className="eyebrow">{role === "admin" ? "HAVEN FOR TEAMS" : "YOUR CAMPUS HOME"}</p>
          <h1>{heading}</h1>
          <p className="auth-subheading">{subheading}</p>
          {notice && <Notice>{notice}</Notice>}
          <form className="form-stack" onSubmit={submit}>
            {isRegister && <Field label="Full name" name="name" autoComplete="name" placeholder="Your name" required />}
            {!isChange && <Field label="Email address" name="email" type="email" autoComplete="email" placeholder="you@campus.edu" required />}
            {!isForgot && <Field label={isChange ? "Current password" : "Password"} name="password" type="password" autoComplete={isChange ? "current-password" : isRegister ? "new-password" : "current-password"} placeholder="At least 8 characters" minLength={8} required />}
            {(isRegister || isChange) && <Field label="Confirm password" name="confirmPassword" type="password" autoComplete="new-password" placeholder="Enter your password again" minLength={8} required />}
            {!isRegister && !isForgot && !isChange && <div className="auth-inline"><span className="check-line"><input id="remember" type="checkbox" /> <label htmlFor="remember">Remember me</label></span><AppLink href={role === "admin" ? "/admin/forgot-password" : "/auth/forgot-password"}>Forgot password?</AppLink></div>}
            <Button type="submit" className="button-full">{isRegister ? "Create student account" : isForgot ? "Send recovery instructions" : isChange ? "Update password" : "Sign in"} <Icon name="chevron" size={16} /></Button>
          </form>
          {!isRegister && !isForgot && !isChange && (
            <div className="role-switch">Signing in as {role === "admin" ? "an admin?" : "a student?"} <AppLink href={role === "admin" ? "/student/login" : "/admin/login"}>Switch portal</AppLink></div>
          )}
          {isForgot && <div className="role-switch">Remembered it? <AppLink href="/student/login">Return to sign in</AppLink></div>}
          {isRegister && <p className="terms-note">By continuing, you agree to follow your hostel’s community guidelines.</p>}
          <p className="preview-caption">Preview only · No credentials are sent or stored</p>
        </div>
      </div>
    </main>
  );
}

function Sidebar({ role, pathname, onClose, hidden }) {
  const items = navItems[role];
  return (
    <aside className="sidebar" aria-hidden={hidden} inert={hidden}>
      <div className="sidebar-brand"><Logo /><button className="sidebar-close" onClick={onClose} aria-label="Close navigation"><span>×</span></button></div>
      <div className="workspace-picker"><div className="workspace-avatar">{role === "admin" ? "H" : "M"}</div><div><strong>{role === "admin" ? "Haven House" : "Maple House"}</strong><small>{role === "admin" ? "Residence workspace" : "Student residence"}</small></div><span className="workspace-caret">⌄</span></div>
      <p className="side-label">{role === "admin" ? "WORKSPACE" : "YOUR SPACE"}</p>
      <nav className="side-nav" aria-label={`${role} navigation`}>
        {items.map((item) => {
          const active = pathname === item.href || (item.href !== `/${role}` && pathname.startsWith(`${item.href}/`));
          return (
            <Link key={item.href} href={item.href} onClick={onClose} aria-current={active ? "page" : undefined} className={`side-link ${active ? "side-link-active" : ""}`}>
              <Icon name={item.icon} size={18} /><span>{item.label}</span>{item.count && <span className="side-count">{item.count}</span>}
            </Link>
          );
        })}
      </nav>
      <div className="sidebar-spacer" />
      <div className="sidebar-help"><div className="help-mark">?</div><strong>Need a hand?</strong><p>We’re here to help you find your way.</p><a href="mailto:hello@haven.example">Get in touch <Icon name="arrow" size={13} /></a></div>
      <div className="sidebar-profile">
        <span className="profile-avatar">{role === "admin" ? "JD" : "AR"}</span>
        <span className="profile-name"><strong>{role === "admin" ? "Jordan Davis" : "Ariana Rahman"}</strong><small>{role === "admin" ? "Residence admin" : "Student · CSE-24"}</small></span>
        <Link href={`/${role}/profile`} className="profile-settings" aria-label="Open profile"><Icon name="settings" size={17} /></Link>
      </div>
    </aside>
  );
}

function StatCard({ label, value, note, icon, tone, trend }) {
  return (
    <Card className="stat-card">
      <div className="stat-top"><span>{label}</span><span className={`stat-icon stat-${tone}`}><Icon name={icon} size={18} /></span></div>
      <div className="stat-value">{value}</div>
      <div className="stat-note"><span className="stat-trend">{trend}</span> {note}</div>
    </Card>
  );
}

function MiniBars() {
  const heights = [34, 48, 41, 58, 45, 70, 53, 65, 48, 78, 62, 88];
  return <div className="mini-bars" aria-label="Occupancy trend over the last twelve months">{heights.map((height, index) => <span key={index} style={{ height: `${height}%` }} className={index === 11 ? "bar-current" : ""} />)}</div>;
}

function AdminDashboard() {
  return (
    <>
      <PageTitle eyebrow="MONDAY, MAY 19, 2025" title="Good morning, Jordan ✳" description="Here’s what’s happening across your residence today." action={<Button href="/admin/students/new"><Icon name="plus" size={16} /> Add a student</Button>} />
      <div className="preview-strip"><span className="preview-strip-icon">i</span><span><strong>Preview mode.</strong> You’re viewing sample records; changes aren’t sent to a backend.</span><AppLink href="/admin/login">API integration notes <Icon name="arrow" size={13} /></AppLink></div>
      <div className="stats-grid">
        <StatCard label="Total residents" value="248" note="vs. last semester" trend="+12%" icon="people" tone="sage" />
        <StatCard label="Rooms occupied" value="86%" note="of 288 total beds" trend="+4%" icon="bed" tone="peach" />
        <StatCard label="Open requests" value="12" note="4 need your attention" trend="3 new" icon="message" tone="lavender" />
        <StatCard label="Registrations" value="18" note="awaiting review" trend="View queue" icon="clipboard" tone="blue" />
      </div>
      <div className="dashboard-grid">
        <Card className="occupancy-card">
          <div className="card-heading"><div><p className="eyebrow">RESIDENCE AT A GLANCE</p><h2>Room occupancy</h2></div><button className="select-chip">This semester <span>⌄</span></button></div>
          <div className="occupancy-numbers"><strong>86<span>%</span></strong><div><Badge tone="green">↗ 4.2%</Badge><small>Compared with last term</small></div></div>
          <MiniBars />
          <div className="chart-labels"><span>Jun</span><span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span></div>
        </Card>
        <Card className="attention-card">
          <div className="card-heading"><div><p className="eyebrow">YOUR TO-DO LIST</p><h2>Needs a little love</h2></div><AppLink href="/admin/complaints" className="subtle-link">See all <Icon name="chevron" size={14} /></AppLink></div>
          <div className="attention-list">
            <AppLink href="/admin/registrations/g-01" className="attention-item"><span className="attention-icon attention-peach"><Icon name="clipboard" size={17} /></span><span className="attention-text"><strong>Review applications</strong><small>18 students are waiting</small></span><Badge tone="amber">18</Badge></AppLink>
            <AppLink href="/admin/complaints/h-02" className="attention-item"><span className="attention-icon attention-blue"><Icon name="message" size={17} /></span><span className="attention-text"><strong>New requests</strong><small>4 messages need a reply</small></span><Badge tone="amber">4</Badge></AppLink>
            <AppLink href="/admin/rooms" className="attention-item"><span className="attention-icon attention-sage"><Icon name="bed" size={17} /></span><span className="attention-text"><strong>Ready to welcome</strong><small>6 beds are available</small></span><Badge tone="green">6</Badge></AppLink>
          </div>
        </Card>
      </div>
      <Card className="table-card">
        <div className="card-heading table-heading"><div><p className="eyebrow">A FEW FAMILIAR FACES</p><h2>Recently registered students</h2></div><Button href="/admin/students" variant="outline">All students <Icon name="chevron" size={14} /></Button></div>
        <DataTable type="students" data={records.students.slice(0, 3)} role="admin" compact />
      </Card>
    </>
  );
}

function StudentDashboard() {
  return (
    <>
      <PageTitle eyebrow="MONDAY, MAY 19, 2025" title="Hi, Ariana ✳" description="A little snapshot of your home away from home." action={<Button href="/student/complaints/new"><Icon name="plus" size={16} /> Ask for help</Button>} />
      <div className="preview-strip"><span className="preview-strip-icon">i</span><span><strong>Preview mode.</strong> This sample student profile isn’t connected to your account.</span><AppLink href="/student/login">Integration notes <Icon name="arrow" size={13} /></AppLink></div>
      <div className="student-welcome">
        <div><p className="eyebrow">YOUR LITTLE CORNER OF CAMPUS</p><h2>Maple House, Room A-204</h2><p>A place to rest, recharge, and make this semester yours.</p><Button href="/student/room" variant="dark">See my room <Icon name="chevron" size={14} /></Button></div>
        <div className="welcome-illustration"><div className="welcome-sun" /><div className="welcome-window"><span /><span /><span /><span /></div><div className="welcome-plant">✳</div><div className="welcome-chair" /></div>
        <div className="welcome-stamp">YOUR<br />HOME<br /><span>✳</span></div>
      </div>
      <div className="stats-grid student-stats">
        <StatCard label="My room" value="A-204" note="Maple House · 2nd floor" icon="bed" tone="sage" />
        <StatCard label="Registration" value="All set" note="Approved on May 12" icon="clipboard" tone="peach" />
        <StatCard label="My requests" value="1 open" note="Study room lighting" icon="message" tone="lavender" />
      </div>
      <div className="student-bottom-grid">
        <Card className="updates-card"><div className="card-heading"><div><p className="eyebrow">FROM YOUR RESIDENCE TEAM</p><h2>A little heads-up</h2></div><span className="update-date">MAY 19</span></div><div className="update-message"><span className="update-bullet" /><div><strong>Quiet hours begin at 10 pm</strong><p>A gentle reminder to keep our shared spaces peaceful after 10 tonight. Thanks for being a great neighbor.</p><small>Haven Residence Team · 2 hours ago</small></div></div></Card>
        <Card className="quicklinks-card"><p className="eyebrow">HERE FOR YOU</p><h2>How can we help?</h2><AppLink href="/student/complaints/new" className="quick-link"><span className="quick-link-icon peach-icon"><Icon name="message" size={17} /></span><span><strong>Something needs fixing?</strong><small>Send a request to your residence team</small></span><Icon name="chevron" size={16} /></AppLink><AppLink href="/student/feedback/new" className="quick-link"><span className="quick-link-icon sage-icon"><Icon name="star" size={17} /></span><span><strong>Share what you think</strong><small>Your feedback makes this place better</small></span><Icon name="chevron" size={16} /></AppLink></Card>
      </div>
    </>
  );
}

function DataTable({ type, data, role, compact = false }) {
  const config = sectionConfig[type];
  if (!data.length) return <div className="empty-state"><span className="empty-icon"><Icon name="search" size={22} /></span><h3>Nothing to see here just yet</h3><p>Try adjusting your search, or add a new record.</p></div>;
  return (
    <div className="table-scroll">
      <table className={compact ? "compact-table" : ""}>
        <thead><tr>{config.columns.map(([, title]) => <th key={title}>{title}</th>)}<th><span className="sr-only">Actions</span></th></tr></thead>
        <tbody>
          {data.map((record) => {
            const href = `/${role}/${type}/${record.id}`;
            return (
              <tr key={record.id}>
                {config.columns.map(([key], index) => (
                  <td key={key}>{key === "status" ? <Badge tone={getStatusTone(record[key])}>{record[key]}</Badge> : index === 0 ? <AppLink className="table-primary" href={href}>{record[key]}</AppLink> : <span className={key === "email" ? "table-muted" : ""}>{record[key]}</span>}</td>
                ))}
                <td className="table-action"><AppLink href={href} className="row-action" aria-label={`View ${config.singular}: ${record.name || record.subject || record.code || record.id}`}><Icon name="chevron" size={16} /></AppLink></td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function ListingPage({ type, role }) {
  const config = sectionConfig[type];
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All statuses");
  const data = role === "student" && type === "complaints"
    ? studentComplaints
    : records[type] || noRecords;
  const filtered = useMemo(() => data.filter((record) => {
    const matchesText = Object.values(record).some((value) => String(value).toLowerCase().includes(query.toLowerCase()));
    return matchesText && (filter === "All statuses" || record.status === filter);
  }), [data, filter, query]);
  const statusOptions = ["All statuses", ...new Set(data.map((item) => item.status))];
  const canAdd = role === "admin" && ["courses", "students", "rooms"].includes(type);
  return (
    <>
      <PageTitle eyebrow={role === "admin" ? "RESIDENCE WORKSPACE" : "YOUR CAMPUS HOME"} title={config.title} description={config.description} action={canAdd && <Button href={`/${role}/${type}/new`}><Icon name="plus" size={16} /> Add {config.singular}</Button>} />
      <Notice>Sample records only. Connect the agreed backend API to load and update live information.</Notice>
      <Card className="list-card">
        <div className="list-toolbar"><label className="search-field"><Icon name="search" size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${config.title.toLowerCase()}...`} aria-label={`Search ${config.title.toLowerCase()}`} /></label><label className="filter-field"><span className="sr-only">Filter by status</span><select value={filter} onChange={(event) => setFilter(event.target.value)}>{statusOptions.map((option) => <option key={option}>{option}</option>)}</select></label></div>
        <DataTable type={type} data={filtered} role={role} />
        {filtered.length > 0 && <div className="list-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{data.length}</strong> sample records</span><span>Sample data <span className="sample-dot" /></span></div>}
      </Card>
    </>
  );
}

function ProfilePage({ role, onNotice }) {
  const initialValues = role === "admin"
    ? { name: "Jordan Davis", email: "jordan.davis@haven.example", phone: "+1 (555) 018-2040", role: "Residence administrator" }
    : { name: "Ariana Rahman", email: "ariana.rahman@campus.edu", phone: "+1 (555) 014-2048", course: "Computer Science", studentId: "CSE-24-018" };
  return (
    <>
      <PageTitle eyebrow="YOUR ACCOUNT" title="My profile" description="Your details, just the way you left them." action={<Button href={`/${role}/change-password`} variant="outline">Change password <Icon name="arrow" size={14} /></Button>} />
      <Notice>These profile details are sample content in preview mode; no changes are saved.</Notice>
      <Card className="form-card"><div className="profile-header"><span className="profile-avatar profile-avatar-large">{role === "admin" ? "JD" : "AR"}</span><div><h2>{role === "admin" ? "Jordan Davis" : "Ariana Rahman"}</h2><p>{role === "admin" ? "Residence administrator" : "Computer Science · Year 2"}</p></div><Badge tone="green">Active</Badge></div><FormPanel title="Personal information" submitLabel="Save changes" fields={[["Full name", "name", "text"], ["Email address", "email", "email"], ["Phone number", "phone", "tel"], ...(role === "student" ? [["Course", "course", "text"], ["Student ID", "studentId", "text"]] : [["Role", "role", "text"]])]} initialValues={initialValues} onNotice={onNotice} /></Card>
    </>
  );
}

function FormPanel({ title, fields, submitLabel, onNotice, onSuccess, type, initialValues = {} }) {
  return (
    <form className="form-panel" onSubmit={(event) => {
      event.preventDefault();
      const password = event.currentTarget.elements.namedItem("newPassword") || event.currentTarget.elements.namedItem("password");
      const confirmPassword = event.currentTarget.elements.namedItem("confirmPassword");
      if (password && confirmPassword && password.value !== confirmPassword.value) {
        confirmPassword.setCustomValidity("Passwords do not match.");
        confirmPassword.reportValidity();
        confirmPassword.addEventListener("input", () => confirmPassword.setCustomValidity(""), { once: true });
        return;
      }
      onNotice("Your form is valid. This preview does not save or submit data.");
      if (onSuccess) onSuccess();
    }}>
      {title && <div className="form-panel-heading"><h2>{title}</h2><p>Fields marked with * are required.</p></div>}
      <div className="form-grid">
        {fields.map(([label, name, kind]) => (
          kind === "textarea"
            ? <label className="field field-wide" key={name}><span>{label} *</span><textarea className="input textarea" name={name} rows={4} required defaultValue={initialValues[name] || ""} placeholder={`Add ${label.toLowerCase()}...`} /></label>
            : kind === "select"
              ? <SelectField key={name} label={`${label} *`} name={name} required defaultValue={initialValues[name] || ""}><option value="">Choose {label.toLowerCase()}</option>{(name === "status" ? type === "complaints" ? ["Open", "In progress", "Resolved"] : ["Pending", "Approved", "Rejected"] : name === "category" ? ["Maintenance", "Facilities", "Dining", "Amenities", "Other"] : ["1 / 5", "2 / 5", "3 / 5", "4 / 5", "5 / 5"]).map((option) => <option key={option}>{option}</option>)}</SelectField>
              : <Field key={name} label={`${label} *`} name={name} type={kind} required defaultValue={initialValues[name] || ""} placeholder={label} autoComplete={name === "email" ? "email" : undefined} />
        ))}
      </div>
      <div className="form-footer"><span>Preview mode · nothing is sent to the server.</span><Button type="submit">{submitLabel} <Icon name="chevron" size={15} /></Button></div>
    </form>
  );
}

function RecordFormPage({ role, type, isNew, onNotice, pathname }) {
  const config = sectionConfig[type];
  const fields = config.fields.map(([name, label, kind]) => [label, name, kind]);
  if (type === "students" && isNew) fields.push(["Temporary password", "password", "password"]);
  const recordId = pathname.split("/")[2];
  const initialRecord = !isNew ? (records[type] || noRecords).find((record) => record.id === recordId) || {} : {};
  const initialValues = { ...initialRecord, password: "" };
  return (
    <>
      <div className="breadcrumbs"><AppLink href={`/${role}/${type}`}>{config.title}</AppLink><Icon name="chevron" size={13} /><span>{isNew ? `Add ${config.singular}` : "Edit details"}</span></div>
      <PageTitle eyebrow={`${config.title.toUpperCase()} · ${isNew ? "NEW RECORD" : "EDIT"}`} title={isNew ? `Add ${config.singular}` : "Edit details"} description={isNew ? `Add a ${config.singular} record to the sample workspace.` : `Update this ${config.singular}’s details.`} />
      <Card className="form-card"><FormPanel title="Record details" fields={fields} submitLabel={isNew ? `Add ${config.singular}` : "Save changes"} initialValues={initialValues} onNotice={onNotice} type={type} /></Card>
    </>
  );
}

function RecordDetails({ role, type, id, onNotice }) {
  const config = sectionConfig[type];
  const record = (role === "student" && type === "complaints"
    ? studentComplaints
    : records[type] || noRecords).find((item) => item.id === id);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [status, setStatus] = useState(record?.status || "Open");
  if (!record) return <Card className="not-found"><span className="not-found-number">404</span><h2>We couldn’t find that record.</h2><p>It may have moved, or it may not be included in this sample dataset.</p><Button href={`/${role}/${type}`} variant="outline">Back to {config.title.toLowerCase()}</Button></Card>;
  const canEdit = role === "admin" && ["courses", "students"].includes(type);
  const canDelete = role === "admin" && type === "courses";
  return (
    <>
      <div className="breadcrumbs"><AppLink href={`/${role}/${type}`}>{config.title}</AppLink><Icon name="chevron" size={13} /><span>{record.name || record.subject || record.id}</span></div>
      <PageTitle eyebrow={`${config.title.toUpperCase()} · SAMPLE RECORD`} title={record.name || record.subject || record.id} description={`Details for this ${config.singular} record.`} action={canEdit && <Button href={`/${role}/${type}/${id}/edit`} variant="outline">Edit details <Icon name="arrow" size={14} /></Button>} />
      <Notice>Sample record only. Status updates and actions are not submitted to a backend.</Notice>
      <div className="detail-grid">
        <Card className="detail-card"><div className="detail-card-heading"><div><p className="eyebrow">RECORD INFORMATION</p><h2>At a glance</h2></div>{record.status && <Badge tone={getStatusTone(status)}>{status}</Badge>}</div><dl className="detail-list">{Object.entries(record).filter(([key]) => key !== "id" && key !== "status").map(([key, value]) => <div key={key}><dt>{labelize(key)}</dt><dd>{value}</dd></div>)}</dl></Card>
        <Card className="detail-side-card"><span className="detail-icon"><Icon name={type === "rooms" ? "bed" : type === "complaints" ? "message" : type === "feedback" ? "star" : "clipboard"} size={21} /></span><p className="eyebrow">QUICK ACTIONS</p><h2>Keep things moving.</h2>
          {role === "admin" && ["complaints", "registrations"].includes(type) && <label className="field status-control"><span>Update status</span><select className="input" value={status} onChange={(event) => { setStatus(event.target.value); onNotice(`Status preview changed to “${event.target.value}”. No update was sent.`); }}><option>Open</option><option>In progress</option><option>Resolved</option><option>Pending</option><option>Approved</option><option>Rejected</option></select></label>}
          <AppLink className="detail-side-link" href={`/${role}/${type}`}>Back to {config.title.toLowerCase()} <Icon name="chevron" size={15} /></AppLink>
          {canEdit && <AppLink className="detail-side-link" href={`/${role}/${type}/${id}/edit`}>Edit this record <Icon name="chevron" size={15} /></AppLink>}
          {canDelete && <Button type="button" variant="text" className="delete-link" onClick={() => setConfirmDelete(true)}>Remove course <Icon name="arrow" size={14} /></Button>}
          {confirmDelete && <div className="confirm-box" role="alert"><strong>Remove this sample record?</strong><p>This action is a preview only and won’t delete any data.</p><div><Button type="button" variant="outline" onClick={() => setConfirmDelete(false)}>Keep it</Button><Button type="button" variant="danger" onClick={() => { setConfirmDelete(false); onNotice("The delete confirmation was previewed only. No data was removed."); }}>Confirm removal</Button></div></div>}
        </Card>
      </div>
    </>
  );
}

function StudentRoom() {
  return (
    <>
      <PageTitle eyebrow="YOUR CAMPUS HOME" title="My room" description="Your own little corner of Maple House." />
      <Notice>Room assignment shown is sample data and may not reflect your actual placement.</Notice>
      <div className="room-detail-layout"><Card className="room-feature"><div className="room-illustration"><div className="room-window"><span /><span /><span /><span /></div><div className="room-bed"><i /><b /></div><div className="room-plant">✳</div><span className="room-art-label">ROOM FOR YOUR NEXT CHAPTER</span></div><div className="room-info"><div><p className="eyebrow">YOUR ASSIGNED SPACE</p><h2>Room A-204</h2><p>Maple House · Second floor</p></div><Badge tone="green">Assigned</Badge></div></Card><Card className="room-facts"><p className="eyebrow">THE LITTLE DETAILS</p><h2>Make yourself at home.</h2><dl className="detail-list"><div><dt>Residence</dt><dd>Maple House</dd></div><div><dt>Room number</dt><dd>A-204</dd></div><div><dt>Floor</dt><dd>Second floor</dd></div><div><dt>Room type</dt><dd>Shared · 2 beds</dd></div><div><dt>Roommate</dt><dd>Not available in preview</dd></div></dl><p className="room-contract-note">Roommate details and room policies will appear here once connected to the student and room APIs.</p></Card></div>
    </>
  );
}

function FeedbackConfirmation({ role }) {
  return <Card className="confirmation-card"><span className="confirmation-icon"><Icon name="check" size={27} /></span><p className="eyebrow">THANK YOU FOR SHARING</p><h2>Your voice makes this place better.</h2><p>Thanks for helping us make campus living more thoughtful. This is a preview confirmation; your message wasn’t submitted.</p><div className="confirmation-actions"><Button href="/student" variant="outline">Back to my overview</Button><Button href="/student/feedback/new">Share more feedback <Icon name="chevron" size={14} /></Button></div>{role === "admin" && <AppLink href="/admin/feedback">Back to feedback <Icon name="chevron" size={14} /></AppLink>}</Card>;
}

function AdminProfilePages({ path, role, onNotice }) {
  if (path.endsWith("change-password")) {
    return <><PageTitle eyebrow="ACCOUNT SECURITY" title="Change password" description="Choose a new password for your Haven account." /><Notice>Password changes are a placeholder until the backend’s password contract is confirmed.</Notice><Card className="form-card"><FormPanel title="Update password" fields={[["Current password", "currentPassword", "password"], ["New password", "newPassword", "password"], ["Confirm new password", "confirmPassword", "password"]]} submitLabel="Update password" onNotice={onNotice} /></Card></>;
  }
  return <ProfilePage role={role} onNotice={onNotice} />;
}

function AdminGuardMessage({ expired }) {
  return (
    <main className="auth-message-page"><Card className="auth-message-card"><span className={`auth-message-icon ${expired ? "icon-amber" : ""}`}><Icon name={expired ? "clock" : "settings"} size={24} /></span><p className="eyebrow">ACCOUNT ACCESS</p><h1>{expired ? "Your session has ended." : "This space is for signed-in members."}</h1><p>{expired ? "Please sign in again to continue. Your backend will confirm your session and handle token refresh." : "Sign in with an authorized account to continue. Role access will be verified by the backend."}</p><div className="confirmation-actions"><Button href="/student/login" variant="outline">Student sign in</Button><Button href="/admin/login">Admin sign in <Icon name="chevron" size={14} /></Button></div><p className="preview-caption">Authentication and route authorization are not connected in this preview.</p></Card></main>
  );
}

function PageContent({ pathname, onNotice, onFeedbackComplete }) {
  const parts = pathname.split("/").filter(Boolean);
  const role = parts[0] === "admin" ? "admin" : parts[0] === "student" ? "student" : null;
  const page = parts[1] || "dashboard";

  if (parts[0] === "auth") {
    return <AuthPage type={parts[1] || "login"} role="student" setNotice={onNotice} />;
  }
  if (parts[0] === "unauthorized") return <AdminGuardMessage />;
  if (parts[0] === "session-expired") return <AdminGuardMessage expired />;
  if (parts[0] === "admin" && page === "login") return <AuthPage type="login" role="admin" setNotice={onNotice} />;
  if (parts[0] === "student" && page === "login") return <AuthPage type="login" role="student" setNotice={onNotice} />;
  if (!role) return <PublicLanding />;
  if (page === "dashboard" || parts.length === 1) return role === "admin" ? <AdminDashboard /> : <StudentDashboard />;
  if (role === "admin" && page === "profile") return <ProfilePage role={role} onNotice={onNotice} />;
  if (role === "admin" && page === "change-password") return <AdminProfilePages path={pathname} role={role} onNotice={onNotice} />;
  if (role === "student" && page === "profile") return <ProfilePage role={role} onNotice={onNotice} />;
  if (role === "student" && page === "change-password") return <AdminProfilePages path={pathname} role={role} onNotice={onNotice} />;
  if (role === "student" && page === "room") return <StudentRoom />;
  if (role === "student" && page === "feedback" && parts[2] === "confirmation") return <FeedbackConfirmation role={role} />;
  if (role === "student" && page === "feedback" && parts[2] === "new") return <><PageTitle eyebrow="YOUR CAMPUS HOME" title="A note for the team" description="Tell us what’s working or what could feel a little better." /><Notice>Your feedback will only be visible to the residence team. Submission is disabled in preview mode.</Notice><Card className="form-card"><FormPanel title="Share feedback" fields={[["Feedback title", "subject", "text"], ["Rating", "rating", "select"], ["Your thoughts", "description", "textarea"]]} submitLabel="Send feedback" onNotice={onNotice} onSuccess={onFeedbackComplete} type="feedback" /></Card><Button href="/student/feedback/confirmation" variant="text">Preview thank-you screen <Icon name="arrow" size={14} /></Button></>;
  if (role === "student" && page === "feedback") return <><PageTitle eyebrow="YOUR CAMPUS HOME" title="Feedback" description="Your thoughts help us make this place better." action={<Button href="/student/feedback/new"><Icon name="plus" size={16} /> Share feedback</Button>} /><Card className="confirmation-card feedback-empty"><span className="confirmation-icon"><Icon name="star" size={24} /></span><h2>Your perspective belongs here.</h2><p>Share a note with your residence team. Feedback history will show here once connected.</p><Button href="/student/feedback/new">Write a note <Icon name="chevron" size={14} /></Button></Card></>;
  if (role === "student" && page === "complaints" && parts[2] === "new") return <><PageTitle eyebrow="YOUR CAMPUS HOME" title="Ask for a hand" description="Let the residence team know what could use a little attention." /><Notice>Share only the information needed to understand your request. This sample form does not submit data.</Notice><Card className="form-card"><FormPanel title="Tell us a little more" fields={[["Subject", "subject", "text"], ["Category", "category", "select"], ["What’s going on?", "description", "textarea"]]} submitLabel="Send request" onNotice={onNotice} type="complaints" role={role} /></Card><div className="quick-categories"><span>Common requests</span><Badge>Maintenance</Badge><Badge>Facilities</Badge><Badge>Dining</Badge><Badge>Other</Badge></div></>;
  if (role === "student" && page === "complaints" && parts.length > 2) return <RecordDetails role={role} type="complaints" id={parts[2]} onNotice={onNotice} />;
  if (role === "student" && page === "complaints") return <ListingPage role={role} type="complaints" />;
  if (role === "admin" && sectionConfig[page]) {
    if (parts[2] === "new" || parts[3] === "edit") return <RecordFormPage role={role} type={page} isNew={parts[2] === "new"} pathname={pathname} onNotice={onNotice} />;
    if (parts[2]) return <RecordDetails role={role} type={page} id={parts[2]} onNotice={onNotice} />;
    return <ListingPage role={role} type={page} />;
  }
  return <Card className="not-found"><span className="not-found-number">404</span><h2>This page isn’t here.</h2><p>Head back to your overview to find your way.</p><Button href={`/${role}`}>Go to overview <Icon name="chevron" size={14} /></Button></Card>;
}

function Portal({ pathname, role, children, notice, setNotice }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const segments = pathname.split("/").filter(Boolean);
  const pageLabel = segments.length > 1 ? labelize(segments[1]) : "Overview";
  useEffect(() => {
    const media = window.matchMedia("(max-width: 800px)");
    const updateViewport = () => setIsMobile(media.matches);
    updateViewport();
    media.addEventListener("change", updateViewport);
    return () => media.removeEventListener("change", updateViewport);
  }, []);
  return (
    <div className="portal">
      {menuOpen && <button className="sidebar-backdrop" onClick={() => setMenuOpen(false)} aria-label="Close navigation" />}
      <Sidebar role={role} pathname={pathname} onClose={() => setMenuOpen(false)} hidden={isMobile && !menuOpen} />
      <div className="portal-main">
        <header className="portal-topbar">
          <button className="menu-toggle" onClick={() => setMenuOpen(true)} aria-label="Open navigation"><Icon name="menu" size={20} /></button>
          <div className="topbar-crumb"><span>{role === "admin" ? "Haven House" : "Maple House"}</span><Icon name="chevron" size={13} /><strong>{pageLabel}</strong></div>
          <div className="topbar-right"><span className="topbar-date">Monday, May 19</span><button className="icon-button" aria-label="Notifications"><Icon name="bell" size={18} /><i /></button><Link href="/" className="topbar-logout"><Icon name="logout" size={16} /><span>Sign out</span></Link></div>
        </header>
        <main className="portal-content">
          {notice && <Notice tone="success">{notice}</Notice>}
          {children}
          <footer className="portal-footer"><Logo /><span>Thoughtful hostel living, together.</span><span>© Haven · Preview workspace</span></footer>
        </main>
      </div>
    </div>
  );
}

export default function HostelApp() {
  const pathname = usePathname();
  const router = useRouter();
  const [noticeState, setNoticeState] = useState({ pathname: "", message: "" });
  const notice = noticeState.pathname === pathname ? noticeState.message : "";
  const setNotice = (message) => setNoticeState({ pathname, message });
  const isPublic = pathname === "/" || pathname.startsWith("/auth/") || pathname === "/admin/login" || pathname === "/admin/forgot-password" || pathname === "/student/login" || pathname === "/unauthorized" || pathname === "/session-expired";
  if (isPublic) {
    if (pathname === "/") return <PublicLanding />;
    if (pathname === "/unauthorized" || pathname === "/session-expired") return <AdminGuardMessage expired={pathname === "/session-expired"} />;
    const parts = pathname.split("/").filter(Boolean);
    const type = parts[0] === "auth" ? parts[1] : pathname.endsWith("forgot-password") ? "forgot-password" : "login";
    const role = pathname.startsWith("/admin") ? "admin" : "student";
    return <AuthPage type={type || "login"} role={role} notice={notice} setNotice={setNotice} />;
  }
  const role = pathname.startsWith("/admin") ? "admin" : "student";
  return <Portal pathname={pathname} role={role} notice={notice} setNotice={setNotice}><PageContent pathname={pathname} onNotice={setNotice} onFeedbackComplete={() => router.push("/student/feedback/confirmation")} /></Portal>;
}
