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
      <span>নিবাস<span className="brand-period">।</span></span>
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

function statusLabel(status = "") {
  const labels = {
    Active: "সক্রিয়",
    Approved: "অনুমোদিত",
    Resolved: "সমাধান হয়েছে",
    Reviewed: "পর্যালোচিত",
    Available: "খালি",
    Pending: "অপেক্ষমাণ",
    Open: "নতুন",
    New: "নতুন",
    Review: "পর্যালোচনায়",
    "In progress": "চলমান",
    Occupied: "পূর্ণ",
    Rejected: "বাতিল",
  };
  return labels[status] || status;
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
        <nav aria-label="প্রধান নেভিগেশন">
          <a href="#why-haven">নিবাস সম্পর্কে</a>
          <a href="#for-everyone">কারা ব্যবহার করবেন</a>
        </nav>
        <div className="landing-actions">
          <AppLink href="/student/login" className="nav-login">লগইন</AppLink>
          <Button href="/auth/register" className="nav-cta">নিবন্ধন করুন <Icon name="chevron" size={15} /></Button>
        </div>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="hero-tag"><span className="tag-dot" /> বাংলাদেশের শিক্ষার্থীদের জন্য ডিজিটাল আবাসন</div>
          <h1>হলজীবন হোক<br /><span>আরও সহজ,</span><br />আরও আপন।</h1>
          <p>আসন আবেদন থেকে দৈনন্দিন সেবা—শিক্ষার্থী ও হল প্রশাসনের সব প্রয়োজন এক নির্ভরযোগ্য ঠিকানায়।</p>
          <div className="hero-actions">
            <Button href="/auth/register" className="button-large">শিক্ষার্থী হিসেবে শুরু করুন <Icon name="chevron" size={17} /></Button>
            <Button href="/admin/login" variant="text">প্রশাসনিক লগইন <Icon name="arrow" size={15} /></Button>
          </div>
          <div className="hero-social">
            <div className="avatar-stack"><span>রা</span><span>হো</span><span>কা</span><span>+২k</span></div>
            <div><strong>শিক্ষার্থীদের কথা ভেবেই তৈরি</strong><small>ক্যাম্পাস জীবনে সহজ সেবা, নিশ্চিন্তে।</small></div>
          </div>
        </div>
        <div className="hero-art" aria-label="বাংলাদেশি আবাসিক হলের চিত্র">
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
          <div className="floating-note note-top"><span className="note-icon"><Icon name="check" size={16} /></span><span><strong>আসন বরাদ্দ নিশ্চিত</strong><small>আপনার আবেদন অনুমোদিত হয়েছে</small></span></div>
          <div className="floating-note note-bottom"><span className="weather-sun">☀</span><span><strong>আপনার আপন ঠিকানা</strong><small>ঢাকা · আবাসিক হল</small></span></div>
          <div className="art-caption">নতুন স্বপ্নের ঠিকানা <span>✳</span></div>
        </div>
      </section>

      <section className="landing-strip" id="why-haven">
        <p>শুধু চার দেয়াল নয়</p>
        <div className="strip-line" />
        <span>ভালো আবাসন বদলে দেয় প্রতিদিন।</span>
      </section>

      <section className="features" id="for-everyone">
        <div className="feature-intro">
          <p className="eyebrow">প্রয়োজনীয় সবকিছু, এক জায়গায়</p>
          <h2>কাগজপত্র কম।<br /><span>সেবার গতি বেশি।</span></h2>
        </div>
        <div className="feature-card"><span className="feature-icon feature-peach"><Icon name="people" /></span><h3>আবাসিক শিক্ষার্থীদের জন্য</h3><p>নিজের কক্ষ, আবেদন, অভিযোগ ও জরুরি আপডেট—সবসময় হাতের কাছে।</p><AppLink href="/student/login">শিক্ষার্থী পোর্টাল <Icon name="arrow" size={14} /></AppLink></div>
        <div className="feature-card"><span className="feature-icon feature-sage"><Icon name="grid" /></span><h3>হল প্রশাসনের জন্য</h3><p>শিক্ষার্থী, কক্ষ, নিবন্ধন ও সেবার অনুরোধ সহজে পরিচালনা করুন।</p><AppLink href="/admin/login">প্রশাসনিক পোর্টাল <Icon name="arrow" size={14} /></AppLink></div>
      </section>
      <footer className="landing-footer"><Logo /><span>আধুনিক আবাসন, আপন ব্যবস্থাপনা।</span><span>© ২০২৬ নিবাস · বাংলাদেশ</span></footer>
    </main>
  );
}

function AuthPage({ type, role, notice, setNotice }) {
  const isRegister = type === "register";
  const isForgot = type === "forgot-password";
  const isChange = type === "change-password";
  const heading = isRegister ? "নতুন অ্যাকাউন্ট খুলুন" : isForgot ? "পাসওয়ার্ড ভুলে গেছেন?" : isChange ? "নতুন পাসওয়ার্ড দিন" : "আবার স্বাগতম";
  const subheading = isRegister
    ? "শিক্ষার্থী পোর্টালে প্রবেশ করতে নিবন্ধন সম্পন্ন করুন।"
    : isForgot
      ? "আপনার নিবন্ধিত ইমেইল দিন—পুনরুদ্ধারের নির্দেশনা পাঠানো হবে।"
      : isChange
        ? "আপনার অ্যাকাউন্টের জন্য একটি নতুন পাসওয়ার্ড নির্ধারণ করুন।"
        : `${role === "admin" ? "হল প্রশাসন" : "শিক্ষার্থী পোর্টালে"} প্রবেশ করুন।`;

  function submit(event) {
    event.preventDefault();
    const password = event.currentTarget.elements.namedItem("password");
    const confirmPassword = event.currentTarget.elements.namedItem("confirmPassword");
    if (password && confirmPassword && password.value !== confirmPassword.value) {
      confirmPassword.setCustomValidity("পাসওয়ার্ড দুটি মিলছে না।");
      confirmPassword.reportValidity();
      confirmPassword.addEventListener("input", () => confirmPassword.setCustomValidity(""), { once: true });
      return;
    }
    setNotice(
      isForgot
        ? "অনুরোধটি প্রস্তুত। ব্যাকএন্ড API যুক্ত হলে পাসওয়ার্ড পুনরুদ্ধার চালু হবে।"
        : isRegister
          ? "তথ্যগুলো ঠিক আছে। নিবন্ধন API যুক্ত না হওয়া পর্যন্ত এটি শুধু প্রিভিউ।"
          : isChange
            ? "ফর্মটি সঠিক। প্রিভিউ মোডে পাসওয়ার্ড পরিবর্তন পাঠানো হয় না।"
            : "লগইন ফর্মটি সঠিক। প্রিভিউ মোডে পরিচয় যাচাই চালু নেই।",
    );
  }

  return (
    <main className="auth-page">
      <div className="auth-visual">
        <Logo light />
        <div className="auth-visual-copy">
          <span className="auth-kicker"><span className="tag-dot" /> আপনার ক্যাম্পাস, আপনার নিবাস</span>
          <h2>হলজীবন হোক<br />আরও সহজ,<br /><span>আরও আপন।</span></h2>
          <p>বাংলাদেশের শিক্ষার্থীদের জন্য আবাসন ও হলসেবার সহজ ডিজিটাল অভিজ্ঞতা।</p>
        </div>
        <div className="auth-art-shape"><div className="shape-building"><span /><span /><span /><span /></div><div className="shape-plant">✳</div></div>
        <span className="auth-footnote">HAVEN · A CAMPUS HOME</span>
      </div>
      <div className="auth-panel">
        {role !== "admin" && <div className="auth-panel-top">        <span>{isRegister ? "আগে থেকেই অ্যাকাউন্ট আছে?" : "নিবাসে নতুন?"}</span><AppLink href={isRegister ? "/student/login" : "/auth/register"}>{isRegister ? "লগইন" : "নিবন্ধন করুন"}</AppLink></div>}
        <div className="auth-form-wrap">
          <AppLink href="/" className="back-home"><span>←</span> হোমে ফিরে যান</AppLink>
          <p className="eyebrow">{role === "admin" ? "হল প্রশাসন" : "আপনার ক্যাম্পাস নিবাস"}</p>
          <h1>{heading}</h1>
          <p className="auth-subheading">{subheading}</p>
          {notice && <Notice>{notice}</Notice>}
          <form className="form-stack" onSubmit={submit}>
            {isRegister && <Field label="পূর্ণ নাম" name="name" autoComplete="name" placeholder="আপনার নাম" required />}
            {!isChange && <Field label="ইমেইল ঠিকানা" name="email" type="email" autoComplete="email" placeholder="name@university.edu.bd" required />}
            {!isForgot && <Field label={isChange ? "বর্তমান পাসওয়ার্ড" : "পাসওয়ার্ড"} name="password" type="password" autoComplete={isChange ? "current-password" : isRegister ? "new-password" : "current-password"} placeholder="কমপক্ষে ৮ অক্ষর" minLength={8} required />}
            {(isRegister || isChange) && <Field label="পাসওয়ার্ড নিশ্চিত করুন" name="confirmPassword" type="password" autoComplete="new-password" placeholder="আবার পাসওয়ার্ড লিখুন" minLength={8} required />}
            {!isRegister && !isForgot && !isChange && <div className="auth-inline"><span className="check-line"><input id="remember" type="checkbox" /> <label htmlFor="remember">লগইন মনে রাখুন</label></span><AppLink href={role === "admin" ? "/admin/forgot-password" : "/auth/forgot-password"}>পাসওয়ার্ড ভুলে গেছেন?</AppLink></div>}
            <Button type="submit" className="button-full">{isRegister ? "শিক্ষার্থী নিবন্ধন" : isForgot ? "পুনরুদ্ধার নির্দেশনা পাঠান" : isChange ? "পাসওয়ার্ড পরিবর্তন" : "লগইন"} <Icon name="chevron" size={16} /></Button>
          </form>
          {!isRegister && !isForgot && !isChange && (
            <div className="role-switch">{role === "admin" ? "শিক্ষার্থী?" : "হল প্রশাসক?"} <AppLink href={role === "admin" ? "/student/login" : "/admin/login"}>অন্য পোর্টালে যান</AppLink></div>
          )}
          {isForgot && <div className="role-switch">মনে পড়েছে? <AppLink href="/student/login">লগইনে ফিরে যান</AppLink></div>}
          {isRegister && <p className="terms-note">চালিয়ে গেলে আপনি হলের নিয়মাবলি মেনে চলতে সম্মত হচ্ছেন।</p>}
          <p className="preview-caption">প্রিভিউ · কোনো পরিচয়তথ্য পাঠানো বা সংরক্ষণ করা হয় না</p>
        </div>
      </div>
    </main>
  );
}

function Sidebar({ role, pathname, onClose, hidden }) {
  const items = navItems[role];
  return (
    <aside className="sidebar" aria-hidden={hidden} inert={hidden}>
      <div className="sidebar-brand"><Logo /><button className="sidebar-close" onClick={onClose} aria-label="নেভিগেশন বন্ধ করুন"><span>×</span></button></div>
      <div className="workspace-picker"><div className="workspace-avatar">{role === "admin" ? "ন" : "ঢা"}</div><div><strong>শহীদ মিনার হল</strong><small>{role === "admin" ? "হল প্রশাসন" : "আবাসিক শিক্ষার্থী"}</small></div><span className="workspace-caret">⌄</span></div>
      <p className="side-label">{role === "admin" ? "প্রশাসনিক মেনু" : "আমার আবাসন"}</p>
      <nav className="side-nav" aria-label={role === "admin" ? "প্রশাসনিক নেভিগেশন" : "শিক্ষার্থী নেভিগেশন"}>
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
      <div className="sidebar-help"><div className="help-mark">?</div><strong>সহায়তা প্রয়োজন?</strong><p>হল-সংক্রান্ত সহায়তার জন্য প্রশাসনের সঙ্গে যোগাযোগ করুন।</p><a href="mailto:help@hostel.example">যোগাযোগ করুন <Icon name="arrow" size={13} /></a></div>
      <div className="sidebar-profile">
        <span className="profile-avatar">{role === "admin" ? "আ" : "রা"}</span>
        <span className="profile-name"><strong>{role === "admin" ? "আবদুল করিম" : "নুসরাত রহমান"}</strong><small>{role === "admin" ? "হল প্রশাসক" : "শিক্ষার্থী · CSE-২৪"}</small></span>
        <Link href={`/${role}/profile`} className="profile-settings" aria-label="প্রোফাইল খুলুন"><Icon name="settings" size={17} /></Link>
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
  return <div className="mini-bars" aria-label="গত বারো মাসে আসন পূরণের প্রবণতা">{heights.map((height, index) => <span key={index} style={{ height: `${height}%` }} className={index === 11 ? "bar-current" : ""} />)}</div>;
}

function AdminDashboard() {
  return (
    <>
      <PageTitle eyebrow="হল প্রশাসন · আজকের সারসংক্ষেপ" title="স্বাগতম, আবদুল করিম ✳" description="আপনার হলের আজকের কার্যক্রম ও জরুরি আপডেট এক নজরে।" action={<Button href="/admin/students/new"><Icon name="plus" size={16} /> শিক্ষার্থী যোগ করুন</Button>} />
      <div className="preview-strip"><span className="preview-strip-icon">i</span><span><strong>প্রিভিউ মোড।</strong> নমুনা তথ্য দেখানো হচ্ছে; পরিবর্তন ব্যাকএন্ডে পাঠানো হচ্ছে না।</span><AppLink href="/admin/login">API-র জন্য তথ্য <Icon name="arrow" size={13} /></AppLink></div>
      <div className="stats-grid">
        <StatCard label="মোট আবাসিক" value="২৪৮" note="গত সেমিস্টারের তুলনায়" trend="+১২%" icon="people" tone="sage" />
        <StatCard label="আসন পূর্ণ" value="৮৬%" note="মোট ২৮৮টি আসনের মধ্যে" trend="+৪%" icon="bed" tone="peach" />
        <StatCard label="চলমান অভিযোগ" value="১২" note="৪টি জরুরি অনুরোধ" trend="৩টি নতুন" icon="message" tone="lavender" />
        <StatCard label="নতুন আবেদন" value="১৮" note="পর্যালোচনার অপেক্ষায়" trend="আবেদন দেখুন" icon="clipboard" tone="blue" />
      </div>
      <div className="dashboard-grid">
        <Card className="occupancy-card">
          <div className="card-heading"><div><p className="eyebrow">হলের সার্বিক চিত্র</p><h2>আসন ব্যবস্থাপনা</h2></div><button className="select-chip">এই সেমিস্টার <span>⌄</span></button></div>
          <div className="occupancy-numbers"><strong>৮৬<span>%</span></strong><div><Badge tone="green">↗ ৪.২%</Badge><small>আগের সেমিস্টারের তুলনায়</small></div></div>
          <MiniBars />
          <div className="chart-labels"><span>জুন</span><span>জুলা</span><span>আগ</span><span>সেপ</span><span>অক্টো</span><span>নভে</span><span>ডিসে</span><span>জানু</span><span>ফেব্রু</span><span>মার্চ</span><span>এপ্রি</span><span>মে</span></div>
        </Card>
        <Card className="attention-card">
          <div className="card-heading"><div><p className="eyebrow">আপনার করণীয়</p><h2>যেসব বিষয়ে নজর দিন</h2></div><AppLink href="/admin/complaints" className="subtle-link">সব দেখুন <Icon name="chevron" size={14} /></AppLink></div>
          <div className="attention-list">
            <AppLink href="/admin/registrations/g-01" className="attention-item"><span className="attention-icon attention-peach"><Icon name="clipboard" size={17} /></span><span className="attention-text"><strong>আবেদন পর্যালোচনা</strong><small>১৮ জন শিক্ষার্থী অপেক্ষায়</small></span><Badge tone="amber">১৮</Badge></AppLink>
            <AppLink href="/admin/complaints/h-02" className="attention-item"><span className="attention-icon attention-blue"><Icon name="message" size={17} /></span><span className="attention-text"><strong>নতুন অভিযোগ</strong><small>৪টি অনুরোধের জবাব বাকি</small></span><Badge tone="amber">৪</Badge></AppLink>
            <AppLink href="/admin/rooms" className="attention-item"><span className="attention-icon attention-sage"><Icon name="bed" size={17} /></span><span className="attention-text"><strong>খালি আসন</strong><small>৬টি আসন বরাদ্দের জন্য প্রস্তুত</small></span><Badge tone="green">৬</Badge></AppLink>
          </div>
        </Card>
      </div>
      <Card className="table-card">
        <div className="card-heading table-heading"><div><p className="eyebrow">সাম্প্রতিক নিবন্ধন</p><h2>নতুন শিক্ষার্থীরা</h2></div><Button href="/admin/students" variant="outline">সব শিক্ষার্থী <Icon name="chevron" size={14} /></Button></div>
        <DataTable type="students" data={records.students.slice(0, 3)} role="admin" compact />
      </Card>
    </>
  );
}

function StudentDashboard() {
  return (
    <>
      <PageTitle eyebrow="শিক্ষার্থী পোর্টাল · আপনার আবাসন" title="স্বাগতম, নুসরাত ✳" description="হলের প্রয়োজনীয় তথ্য ও সেবাগুলো এক নজরে দেখে নিন।" action={<Button href="/student/complaints/new"><Icon name="plus" size={16} /> অভিযোগ জানান</Button>} />
      <div className="preview-strip"><span className="preview-strip-icon">i</span><span><strong>প্রিভিউ মোড।</strong> এই শিক্ষার্থী প্রোফাইলটি কোনো অ্যাকাউন্টের সঙ্গে যুক্ত নয়।</span><AppLink href="/student/login">ইন্টিগ্রেশন তথ্য <Icon name="arrow" size={13} /></AppLink></div>
      <div className="student-welcome">
        <div><p className="eyebrow">আপনার ক্যাম্পাস নিবাস</p><h2>শহীদ মিনার হল · কক্ষ ২০৪</h2><p>পড়াশোনা, বিশ্রাম আর নতুন স্বপ্নের আপন ঠিকানা।</p><Button href="/student/room" variant="dark">আমার কক্ষ দেখুন <Icon name="chevron" size={14} /></Button></div>
        <div className="welcome-illustration"><div className="welcome-sun" /><div className="welcome-window"><span /><span /><span /><span /></div><div className="welcome-plant">✳</div><div className="welcome-chair" /></div>
        <div className="welcome-stamp">আমার<br />নিবাস<br /><span>✳</span></div>
      </div>
      <div className="stats-grid student-stats">
        <StatCard label="আমার কক্ষ" value="২০৪" note="শহীদ মিনার হল · ২য় তলা" icon="bed" tone="sage" />
        <StatCard label="আবাসন আবেদন" value="অনুমোদিত" note="১২ মে অনুমোদিত" icon="clipboard" tone="peach" />
        <StatCard label="আমার অভিযোগ" value="১টি চলমান" note="পড়ার কক্ষের আলো" icon="message" tone="lavender" />
      </div>
      <div className="student-bottom-grid">
        <Card className="updates-card"><div className="card-heading"><div><p className="eyebrow">হল প্রশাসনের বার্তা</p><h2>জেনে রাখুন</h2></div><span className="update-date">আজকের আপডেট</span></div><div className="update-message"><span className="update-bullet" /><div><strong>রাত ১০টা থেকে নীরব সময়</strong><p>রাত ১০টার পর কমন স্পেসে শব্দ কম রাখার অনুরোধ রইল। সবার সহযোগিতার জন্য ধন্যবাদ।</p><small>হল প্রশাসন · ২ ঘণ্টা আগে</small></div></div></Card>
        <Card className="quicklinks-card"><p className="eyebrow">আপনার পাশে আছি</p><h2>কীভাবে সাহায্য করতে পারি?</h2><AppLink href="/student/complaints/new" className="quick-link"><span className="quick-link-icon peach-icon"><Icon name="message" size={17} /></span><span><strong>কিছু মেরামত দরকার?</strong><small>হল প্রশাসনকে সমস্যাটি জানান</small></span><Icon name="chevron" size={16} /></AppLink><AppLink href="/student/feedback/new" className="quick-link"><span className="quick-link-icon sage-icon"><Icon name="star" size={17} /></span><span><strong>আপনার মতামত জানান</strong><small>আপনার মতামতে হল হবে আরও ভালো</small></span><Icon name="chevron" size={16} /></AppLink></Card>
      </div>
    </>
  );
}

function DataTable({ type, data, role, compact = false }) {
  const config = sectionConfig[type];
  if (!data.length) return <div className="empty-state"><span className="empty-icon"><Icon name="search" size={22} /></span><h3>এখানে এখনো কিছু নেই</h3><p>অনুসন্ধান পরিবর্তন করুন অথবা নতুন তথ্য যোগ করুন।</p></div>;
  return (
    <div className="table-scroll">
      <table className={compact ? "compact-table" : ""}>
        <thead><tr>{config.columns.map(([, title]) => <th key={title}>{title}</th>)}<th><span className="sr-only">কাজ</span></th></tr></thead>
        <tbody>
          {data.map((record) => {
            const href = `/${role}/${type}/${record.id}`;
            return (
              <tr key={record.id}>
                {config.columns.map(([key], index) => (
                  <td key={key}>{key === "status" ? <Badge tone={getStatusTone(record[key])}>{statusLabel(record[key])}</Badge> : index === 0 ? <AppLink className="table-primary" href={href}>{record[key]}</AppLink> : <span className={key === "email" ? "table-muted" : ""}>{record[key]}</span>}</td>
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
      <PageTitle eyebrow={role === "admin" ? "হল প্রশাসন" : "আপনার আবাসন"} title={config.title} description={config.description} action={canAdd && <Button href={`/${role}/${type}/new`}><Icon name="plus" size={16} /> নতুন {config.singular}</Button>} />
      <Notice>শুধু নমুনা তথ্য। লাইভ তথ্য ও পরিবর্তনের জন্য নির্ধারিত ব্যাকএন্ড API যুক্ত করতে হবে।</Notice>
      <Card className="list-card">
        <div className="list-toolbar"><label className="search-field"><Icon name="search" size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`${config.title} খুঁজুন...`} aria-label={`${config.title} অনুসন্ধান`} /></label><label className="filter-field"><span className="sr-only">অবস্থা অনুযায়ী ছাঁকুন</span><select value={filter} onChange={(event) => setFilter(event.target.value)}>{statusOptions.map((option) => <option key={option} value={option}>{option === "All statuses" ? "সব অবস্থা" : statusLabel(option)}</option>)}</select></label></div>
        <DataTable type={type} data={filtered} role={role} />
        {filtered.length > 0 && <div className="list-footer"><span><strong>{filtered.length}</strong> / <strong>{data.length}</strong>টি নমুনা তথ্য</span><span>নমুনা ডেটা <span className="sample-dot" /></span></div>}
      </Card>
    </>
  );
}

function ProfilePage({ role, onNotice }) {
  const initialValues = role === "admin"
    ? { name: "আবদুল করিম", email: "abdul.karim@hall.example", phone: "+880 1712-345678", role: "হল প্রশাসক" }
    : { name: "নুসরাত রহমান", email: "nusrat.rahman@university.edu.bd", phone: "+880 1812-345678", course: "কম্পিউটার বিজ্ঞান", studentId: "CSE-২৪-০১৮" };
  return (
    <>
      <PageTitle eyebrow="আপনার অ্যাকাউন্ট" title="আমার প্রোফাইল" description="আপনার ব্যক্তিগত তথ্য দেখুন ও হালনাগাদ করুন।" action={<Button href={`/${role}/change-password`} variant="outline">পাসওয়ার্ড পরিবর্তন <Icon name="arrow" size={14} /></Button>} />
      <Notice>প্রিভিউ মোডে নমুনা প্রোফাইল দেখানো হচ্ছে; কোনো পরিবর্তন সংরক্ষিত হবে না।</Notice>
      <Card className="form-card"><div className="profile-header"><span className="profile-avatar profile-avatar-large">{role === "admin" ? "আক" : "নু"}</span><div><h2>{role === "admin" ? "আবদুল করিম" : "নুসরাত রহমান"}</h2><p>{role === "admin" ? "হল প্রশাসক" : "কম্পিউটার বিজ্ঞান · ২য় বর্ষ"}</p></div><Badge tone="green">সক্রিয়</Badge></div><FormPanel title="ব্যক্তিগত তথ্য" submitLabel="তথ্য সংরক্ষণ করুন" fields={[["পূর্ণ নাম", "name", "text"], ["ইমেইল ঠিকানা", "email", "email"], ["মোবাইল নম্বর", "phone", "tel"], ...(role === "student" ? [["বিভাগ", "course", "text"], ["শিক্ষার্থী আইডি", "studentId", "text"]] : [["পদবি", "role", "text"]])]} initialValues={initialValues} onNotice={onNotice} /></Card>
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
        confirmPassword.setCustomValidity("পাসওয়ার্ড দুটি মিলছে না।");
        confirmPassword.reportValidity();
        confirmPassword.addEventListener("input", () => confirmPassword.setCustomValidity(""), { once: true });
        return;
      }
      onNotice("ফর্মটি সঠিক। প্রিভিউ মোডে তথ্য সংরক্ষণ বা জমা হয় না।");
      if (onSuccess) onSuccess();
    }}>
      {title && <div className="form-panel-heading"><h2>{title}</h2><p>* চিহ্নিত ঘরগুলো পূরণ করা আবশ্যক।</p></div>}
      <div className="form-grid">
        {fields.map(([label, name, kind]) => (
          kind === "textarea"
            ? <label className="field field-wide" key={name}><span>{label} *</span><textarea className="input textarea" name={name} rows={4} required defaultValue={initialValues[name] || ""} placeholder={`${label} লিখুন...`} /></label>
            : kind === "select"
              ? <SelectField key={name} label={`${label} *`} name={name} required defaultValue={initialValues[name] || ""}><option value="">নির্বাচন করুন</option>{(name === "status" ? type === "complaints" ? ["Open", "In progress", "Resolved"] : ["Pending", "Approved", "Rejected"] : name === "category" ? ["Maintenance", "Facilities", "Dining", "Amenities", "Other"] : ["1 / 5", "2 / 5", "3 / 5", "4 / 5", "5 / 5"]).map((option) => <option key={option} value={option}>{name === "status" ? statusLabel(option) : name === "rating" ? `${option.replace(" / 5", "")} / ৫` : ({ Maintenance: "রক্ষণাবেক্ষণ", Facilities: "সুবিধা", Dining: "খাবার", Amenities: "অন্যান্য সুবিধা", Other: "অন্যান্য" }[option] || option)}</option>)}</SelectField>
              : <Field key={name} label={`${label} *`} name={name} type={kind} required defaultValue={initialValues[name] || ""} placeholder={label} autoComplete={name === "email" ? "email" : undefined} />
        ))}
      </div>
      <div className="form-footer"><span>প্রিভিউ মোড · কোনো তথ্য সার্ভারে পাঠানো হয় না।</span><Button type="submit">{submitLabel} <Icon name="chevron" size={15} /></Button></div>
    </form>
  );
}

function RecordFormPage({ role, type, isNew, onNotice, pathname }) {
  const config = sectionConfig[type];
  const fields = config.fields.map(([name, label, kind]) => [label, name, kind]);
  if (type === "students" && isNew) fields.push(["অস্থায়ী পাসওয়ার্ড", "password", "password"]);
  const recordId = pathname.split("/")[2];
  const initialRecord = !isNew ? (records[type] || noRecords).find((record) => record.id === recordId) || {} : {};
  const initialValues = { ...initialRecord, password: "" };
  return (
    <>
      <div className="breadcrumbs"><AppLink href={`/${role}/${type}`}>{config.title}</AppLink><Icon name="chevron" size={13} /><span>{isNew ? `নতুন ${config.singular}` : "তথ্য সম্পাদনা"}</span></div>
      <PageTitle eyebrow={`${config.title} · ${isNew ? "নতুন তথ্য" : "সম্পাদনা"}`} title={isNew ? `নতুন ${config.singular}` : "তথ্য সম্পাদনা"} description={isNew ? `নমুনা ব্যবস্থাপনায় ${config.singular}র তথ্য যোগ করুন।` : `${config.singular}র তথ্য হালনাগাদ করুন।`} />
      <Card className="form-card"><FormPanel title="প্রয়োজনীয় তথ্য" fields={fields} submitLabel={isNew ? "যোগ করুন" : "সংরক্ষণ করুন"} initialValues={initialValues} onNotice={onNotice} type={type} /></Card>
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
  if (!record) return <Card className="not-found"><span className="not-found-number">৪০৪</span><h2>তথ্যটি খুঁজে পাওয়া যায়নি।</h2><p>তথ্যটি সরানো হয়েছে অথবা নমুনা তালিকায় নেই।</p><Button href={`/${role}/${type}`} variant="outline">{config.title} তালিকায় ফিরুন</Button></Card>;
  const canEdit = role === "admin" && ["courses", "students"].includes(type);
  const canDelete = role === "admin" && type === "courses";
  return (
    <>
      <div className="breadcrumbs"><AppLink href={`/${role}/${type}`}>{config.title}</AppLink><Icon name="chevron" size={13} /><span>{record.name || record.subject || record.id}</span></div>
      <PageTitle eyebrow={`${config.title} · নমুনা তথ্য`} title={record.name || record.subject || record.id} description={`${config.singular}র বিস্তারিত তথ্য।`} action={canEdit && <Button href={`/${role}/${type}/${id}/edit`} variant="outline">তথ্য সম্পাদনা <Icon name="arrow" size={14} /></Button>} />
      <Notice>শুধু নমুনা তথ্য। অবস্থা পরিবর্তন বা অন্য কোনো কাজ ব্যাকএন্ডে পাঠানো হয় না।</Notice>
      <div className="detail-grid">
        <Card className="detail-card"><div className="detail-card-heading"><div><p className="eyebrow">তথ্যের সারাংশ</p><h2>এক নজরে</h2></div>{record.status && <Badge tone={getStatusTone(status)}>{statusLabel(status)}</Badge>}</div><dl className="detail-list">{Object.entries(record).filter(([key]) => key !== "id" && key !== "status").map(([key, value]) => <div key={key}><dt>{({ name: "নাম", email: "ইমেইল", course: "কোর্স", room: "কক্ষ", code: "কোড", students: "শিক্ষার্থী", duration: "মেয়াদ", block: "হল", capacity: "ধারণক্ষমতা", occupants: "আবাসিক", submitted: "জমার তারিখ", subject: "বিষয়", category: "ধরন", rating: "রেটিং" }[key] || labelize(key))}</dt><dd>{value}</dd></div>)}</dl></Card>
        <Card className="detail-side-card"><span className="detail-icon"><Icon name={type === "rooms" ? "bed" : type === "complaints" ? "message" : type === "feedback" ? "star" : "clipboard"} size={21} /></span><p className="eyebrow">দ্রুত কাজ</p><h2>কাজ এগিয়ে নিন।</h2>
          {role === "admin" && ["complaints", "registrations"].includes(type) && <label className="field status-control"><span>অবস্থা পরিবর্তন</span><select className="input" value={status} onChange={(event) => { setStatus(event.target.value); onNotice(`অবস্থা “${statusLabel(event.target.value)}” হিসেবে দেখানো হচ্ছে। কোনো পরিবর্তন পাঠানো হয়নি।`); }}><option value="Open">নতুন</option><option value="In progress">চলমান</option><option value="Resolved">সমাধান হয়েছে</option><option value="Pending">অপেক্ষমাণ</option><option value="Approved">অনুমোদিত</option><option value="Rejected">বাতিল</option></select></label>}
          <AppLink className="detail-side-link" href={`/${role}/${type}`}>{config.title} তালিকায় ফিরুন <Icon name="chevron" size={15} /></AppLink>
          {canEdit && <AppLink className="detail-side-link" href={`/${role}/${type}/${id}/edit`}>তথ্য সম্পাদনা <Icon name="chevron" size={15} /></AppLink>}
          {canDelete && <Button type="button" variant="text" className="delete-link" onClick={() => setConfirmDelete(true)}>কোর্স মুছে ফেলুন <Icon name="arrow" size={14} /></Button>}
          {confirmDelete && <div className="confirm-box" role="alert"><strong>এই নমুনা তথ্য মুছে ফেলবেন?</strong><p>এটি শুধু প্রিভিউ; কোনো তথ্য মুছে ফেলা হবে না।</p><div><Button type="button" variant="outline" onClick={() => setConfirmDelete(false)}>না, রাখুন</Button><Button type="button" variant="danger" onClick={() => { setConfirmDelete(false); onNotice("মুছে ফেলার ধাপটি শুধু প্রিভিউ করা হয়েছে; কোনো তথ্য মুছে যায়নি।"); }}>হ্যাঁ, মুছুন</Button></div></div>}
        </Card>
      </div>
    </>
  );
}

function StudentRoom() {
  return (
    <>
      <PageTitle eyebrow="আপনার ক্যাম্পাস নিবাস" title="আমার কক্ষ" description="হলে আপনার থাকার জায়গার প্রয়োজনীয় তথ্য।" />
      <Notice>এখানে নমুনা কক্ষ বরাদ্দ দেখানো হচ্ছে; আপনার প্রকৃত বরাদ্দ ভিন্ন হতে পারে।</Notice>
      <div className="room-detail-layout"><Card className="room-feature"><div className="room-illustration"><div className="room-window"><span /><span /><span /><span /></div><div className="room-bed"><i /><b /></div><div className="room-plant">✳</div><span className="room-art-label">আপনার নতুন অধ্যায়ের ঠিকানা</span></div><div className="room-info"><div><p className="eyebrow">আপনার বরাদ্দকৃত কক্ষ</p><h2>কক্ষ ২০৪</h2><p>শহীদ মিনার হল · দ্বিতীয় তলা</p></div><Badge tone="green">বরাদ্দকৃত</Badge></div></Card><Card className="room-facts"><p className="eyebrow">কক্ষের বিস্তারিত</p><h2>আপনার আপন ঠিকানা।</h2><dl className="detail-list"><div><dt>হল</dt><dd>শহীদ মিনার হল</dd></div><div><dt>কক্ষ নম্বর</dt><dd>২০৪</dd></div><div><dt>তলা</dt><dd>দ্বিতীয় তলা</dd></div><div><dt>কক্ষের ধরন</dt><dd>শেয়ার্ড · ২টি আসন</dd></div><div><dt>রুমমেট</dt><dd>প্রিভিউতে পাওয়া যাচ্ছে না</dd></div></dl><p className="room-contract-note">শিক্ষার্থী ও কক্ষ API যুক্ত হলে রুমমেটের তথ্য এবং হলের নীতিমালা এখানে দেখা যাবে।</p></Card></div>
    </>
  );
}

function FeedbackConfirmation({ role }) {
  return <Card className="confirmation-card"><span className="confirmation-icon"><Icon name="check" size={27} /></span><p className="eyebrow">মতামত জানানোর জন্য ধন্যবাদ</p><h2>আপনার মতামতেই হল হবে আরও ভালো।</h2><p>হলের জীবনকে আরও সুন্দর করতে পাশে থাকার জন্য ধন্যবাদ। এটি একটি প্রিভিউ—আপনার বার্তা জমা হয়নি।</p><div className="confirmation-actions"><Button href="/student" variant="outline">আমার হোমে ফিরুন</Button><Button href="/student/feedback/new">আরও মতামত দিন <Icon name="chevron" size={14} /></Button></div>{role === "admin" && <AppLink href="/admin/feedback">মতামত তালিকায় ফিরুন <Icon name="chevron" size={14} /></AppLink>}</Card>;
}

function AdminProfilePages({ path, role, onNotice }) {
  if (path.endsWith("change-password")) {
    return <><PageTitle eyebrow="অ্যাকাউন্ট নিরাপত্তা" title="পাসওয়ার্ড পরিবর্তন" description="আপনার অ্যাকাউন্টের জন্য নতুন পাসওয়ার্ড নির্ধারণ করুন।" /><Notice>ব্যাকএন্ডের পাসওয়ার্ড API নির্ধারিত না হওয়া পর্যন্ত এই ফর্মটি প্রিভিউ হিসেবে থাকবে।</Notice><Card className="form-card"><FormPanel title="নতুন পাসওয়ার্ড" fields={[["বর্তমান পাসওয়ার্ড", "currentPassword", "password"], ["নতুন পাসওয়ার্ড", "newPassword", "password"], ["নতুন পাসওয়ার্ড নিশ্চিত করুন", "confirmPassword", "password"]]} submitLabel="পাসওয়ার্ড পরিবর্তন" onNotice={onNotice} /></Card></>;
  }
  return <ProfilePage role={role} onNotice={onNotice} />;
}

function AdminGuardMessage({ expired }) {
  return (
    <main className="auth-message-page"><Card className="auth-message-card"><span className={`auth-message-icon ${expired ? "icon-amber" : ""}`}><Icon name={expired ? "clock" : "settings"} size={24} /></span><p className="eyebrow">অ্যাকাউন্টে প্রবেশ</p><h1>{expired ? "আপনার সেশনের মেয়াদ শেষ হয়েছে।" : "এই পৃষ্ঠাটি অনুমোদিত ব্যবহারকারীদের জন্য।"}</h1><p>{expired ? "চালিয়ে যেতে আবার লগইন করুন। ব্যাকএন্ড আপনার সেশন যাচাই ও টোকেন রিফ্রেশ করবে।" : "চালিয়ে যেতে অনুমোদিত অ্যাকাউন্ট দিয়ে লগইন করুন। ব্যাকএন্ড ব্যবহারকারীর ভূমিকা যাচাই করবে।"}</p><div className="confirmation-actions"><Button href="/student/login" variant="outline">শিক্ষার্থী লগইন</Button><Button href="/admin/login">প্রশাসনিক লগইন <Icon name="chevron" size={14} /></Button></div><p className="preview-caption">এই প্রিভিউতে পরিচয় যাচাই ও রুট অনুমোদন চালু নেই।</p></Card></main>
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
  if (role === "student" && page === "feedback" && parts[2] === "new") return <><PageTitle eyebrow="আপনার আবাসন" title="হলকে মতামত জানান" description="কোন বিষয়টি ভালো লাগছে, আর কী আরও ভালো হতে পারে—জানান।" /><Notice>আপনার মতামত শুধু হল প্রশাসন দেখতে পাবে। প্রিভিউ মোডে জমা দেওয়া বন্ধ আছে।</Notice><Card className="form-card"><FormPanel title="আপনার মতামত" fields={[["মতামতের শিরোনাম", "subject", "text"], ["রেটিং", "rating", "select"], ["আপনার কথা", "description", "textarea"]]} submitLabel="মতামত জমা দিন" onNotice={onNotice} onSuccess={onFeedbackComplete} type="feedback" /></Card><Button href="/student/feedback/confirmation" variant="text">ধন্যবাদ বার্তার প্রিভিউ <Icon name="arrow" size={14} /></Button></>;
  if (role === "student" && page === "feedback") return <><PageTitle eyebrow="আপনার আবাসন" title="মতামত" description="আপনার মতামতেই হলের জীবন আরও সুন্দর হবে।" action={<Button href="/student/feedback/new"><Icon name="plus" size={16} /> মতামত দিন</Button>} /><Card className="confirmation-card feedback-empty"><span className="confirmation-icon"><Icon name="star" size={24} /></span><h2>আপনার মতামতের অপেক্ষায়।</h2><p>হল প্রশাসনের সঙ্গে আপনার কথা ভাগ করে নিন। API যুক্ত হলে আগের মতামত এখানেই দেখা যাবে।</p><Button href="/student/feedback/new">মতামত লিখুন <Icon name="chevron" size={14} /></Button></Card></>;
  if (role === "student" && page === "complaints" && parts[2] === "new") return <><PageTitle eyebrow="আপনার আবাসন" title="সমস্যার কথা জানান" description="হলের কোন বিষয়ে সহায়তা প্রয়োজন, প্রশাসনকে জানান।" /><Notice>সমস্যা বোঝার জন্য প্রয়োজনীয় তথ্যটুকুই লিখুন। এই নমুনা ফর্ম জমা হয় না।</Notice><Card className="form-card"><FormPanel title="সমস্যার বিবরণ" fields={[["বিষয়", "subject", "text"], ["ধরন", "category", "select"], ["কী সমস্যা হচ্ছে?", "description", "textarea"]]} submitLabel="অনুরোধ পাঠান" onNotice={onNotice} type="complaints" role={role} /></Card><div className="quick-categories"><span>সাধারণ অনুরোধ</span><Badge>রক্ষণাবেক্ষণ</Badge><Badge>সুবিধা</Badge><Badge>খাবার</Badge><Badge>অন্যান্য</Badge></div></>;
  if (role === "student" && page === "complaints" && parts.length > 2) return <RecordDetails role={role} type="complaints" id={parts[2]} onNotice={onNotice} />;
  if (role === "student" && page === "complaints") return <ListingPage role={role} type="complaints" />;
  if (role === "admin" && sectionConfig[page]) {
    if (parts[2] === "new" || parts[3] === "edit") return <RecordFormPage role={role} type={page} isNew={parts[2] === "new"} pathname={pathname} onNotice={onNotice} />;
    if (parts[2]) return <RecordDetails role={role} type={page} id={parts[2]} onNotice={onNotice} />;
    return <ListingPage role={role} type={page} />;
  }
  return <Card className="not-found"><span className="not-found-number">৪০৪</span><h2>পৃষ্ঠাটি পাওয়া যায়নি।</h2><p>আপনার হোম পেজে ফিরে প্রয়োজনীয় তথ্য খুঁজে নিন।</p><Button href={`/${role}`}>হোমে ফিরুন <Icon name="chevron" size={14} /></Button></Card>;
}

function Portal({ pathname, role, children, notice, setNotice }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const segments = pathname.split("/").filter(Boolean);
  const pageLabel = segments.length > 1
    ? navItems[role].find((item) => item.href === `/${role}/${segments[1]}`)?.label ||
      ({ profile: "প্রোফাইল", "change-password": "পাসওয়ার্ড", new: "নতুন তথ্য" }[segments[1]] || labelize(segments[1]))
    : "হোম";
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
          <button className="menu-toggle" onClick={() => setMenuOpen(true)} aria-label="নেভিগেশন খুলুন"><Icon name="menu" size={20} /></button>
          <div className="topbar-crumb"><span>শহীদ মিনার হল</span><Icon name="chevron" size={13} /><strong>{pageLabel}</strong></div>
          <div className="topbar-right"><span className="topbar-date">ঢাকা, বাংলাদেশ</span><button className="icon-button" aria-label="বিজ্ঞপ্তি"><Icon name="bell" size={18} /><i /></button><Link href="/" className="topbar-logout"><Icon name="logout" size={16} /><span>লগআউট</span></Link></div>
        </header>
        <main className="portal-content">
          {notice && <Notice tone="success">{notice}</Notice>}
          {children}
          <footer className="portal-footer"><Logo /><span>আধুনিক আবাসন, আপন ব্যবস্থাপনা।</span><span>© নিবাস · প্রিভিউ</span></footer>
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
