"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { navItems } from "@/lib/portal-config";
import { Icon } from "@/components/ui";
import { labelize, Logo, Notice } from "@/components/portal/shared";
import { clearApiAccessToken } from "@/lib/api";

function Sidebar({ role, pathname, onClose, hidden }) {
  const items = navItems[role];
  return (
    <aside className="sidebar" aria-hidden={hidden} inert={hidden}>
      <div className="sidebar-brand">
        <Logo />
        <button
          className="sidebar-close"
          onClick={onClose}
          aria-label="নেভিগেশন বন্ধ করুন"
        >
          <span>×</span>
        </button>
      </div>
      <div className="workspace-picker">
        <div className="workspace-avatar">{role === "admin" ? "প্র" : "শ"}</div>
        <div>
          <strong>{role === "admin" ? "প্রশাসনিক পোর্টাল" : "শিক্ষার্থী পোর্টাল"}</strong>
          <small>{role === "admin" ? "হল প্রশাসন" : "আবাসিক অ্যাকাউন্ট"}</small>
        </div>
        <span className="workspace-caret">⌄</span>
      </div>
      <p className="side-label">
        {role === "admin" ? "প্রশাসনিক মেনু" : "আমার আবাসন"}
      </p>
      <nav
        className="side-nav"
        aria-label={
          role === "admin" ? "প্রশাসনিক নেভিগেশন" : "শিক্ষার্থী নেভিগেশন"
        }
      >
        {items.map((item) => {
          const active =
            pathname === item.href ||
            (item.href !== `/${role}` && pathname.startsWith(`${item.href}/`));
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              aria-current={active ? "page" : undefined}
              className={`side-link ${active ? "side-link-active" : ""}`}
            >
              <Icon name={item.icon} size={18} />
              <span>{item.label}</span>
              {item.count && <span className="side-count">{item.count}</span>}
            </Link>
          );
        })}
      </nav>
      <div className="sidebar-spacer" />
      <div className="sidebar-help">
        <div className="help-mark">?</div>
        <strong>সহায়তা প্রয়োজন?</strong>
        <p>লাইভ সেবা তথ্যের জন্য বর্তমান পোর্টাল ব্যবহার করুন।</p>
        <a href={role === "admin" ? "/admin/complaints" : "/student/complaints"}>
          সেবা দেখুন <Icon name="arrow" size={13} />
        </a>
      </div>
      <div className="sidebar-profile">
        <span className="profile-avatar">{role === "admin" ? "প্র" : "শ"}</span>
        <span className="profile-name">
          <strong>{role === "admin" ? "হল প্রশাসক" : "শিক্ষার্থী"}</strong>
          <small>{role === "admin" ? "Admin" : "Student"}</small>
        </span>
        <Link
          href={`/${role}/profile`}
          className="profile-settings"
          aria-label="প্রোফাইল খুলুন"
        >
          <Icon name="settings" size={17} />
        </Link>
      </div>
    </aside>
  );
}

export default function PortalLayout({
  pathname,
  role,
  children,
  notice,
  noticeTone,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const segments = pathname.split("/").filter(Boolean);
  const pageLabel =
    segments.length > 1
      ? navItems[role].find((item) => item.href === `/${role}/${segments[1]}`)
          ?.label ||
        {
          profile: "প্রোফাইল",
          "change-password": "পাসওয়ার্ড",
          new: "নতুন তথ্য",
        }[segments[1]] ||
        labelize(segments[1])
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
      {menuOpen && (
        <button
          className="sidebar-backdrop"
          onClick={() => setMenuOpen(false)}
          aria-label="Close navigation"
        />
      )}
      <Sidebar
        role={role}
        pathname={pathname}
        onClose={() => setMenuOpen(false)}
        hidden={isMobile && !menuOpen}
      />
      <div className="portal-main">
        <header className="portal-topbar">
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="নেভিগেশন খুলুন"
          >
            <Icon name="menu" size={20} />
          </button>
          <div className="topbar-crumb">
            <span>{role === "admin" ? "প্রশাসনিক" : "শিক্ষার্থী"}</span>
            <Icon name="chevron" size={13} />
            <strong>{pageLabel}</strong>
          </div>
          <div className="topbar-right">
            <span className="topbar-date">ঢাকা, বাংলাদেশ</span>
            <button className="icon-button" aria-label="বিজ্ঞপ্তি">
              <Icon name="bell" size={18} />
              <i />
            </button>
            <Link
              href={`/${role}/login`}
              className="topbar-logout"
              onClick={clearApiAccessToken}
            >
              <Icon name="logout" size={16} />
              <span>লগআউট</span>
            </Link>
          </div>
        </header>
        <main className="portal-content">
          {notice && <Notice tone={noticeTone || "info"}>{notice}</Notice>}
          {children}
          <footer className="portal-footer">
            <Logo />
            <span>আধুনিক আবাসন, আপন ব্যবস্থাপনা।</span>
            <span>© ২০২৬ নিবাস</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
