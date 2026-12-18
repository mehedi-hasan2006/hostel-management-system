import Link from "next/link";
import { Icon } from "@/components/ui";

export const labelize = (value) =>
  value
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export function Logo({ light = false }) {
  return (
    <Link href="/" className={`brand ${light ? "brand-light" : ""}`}>
      <span className="brand-mark"><Icon name="bed" size={19} /></span>
      <span>নিবাস<span className="brand-period">।</span></span>
    </Link>
  );
}

export function getStatusTone(status = "") {
  const value = status.toLowerCase();
  if (["active", "approved", "resolved", "reviewed", "available"].includes(value)) return "green";
  if (["pending", "open", "new", "review"].includes(value)) return "amber";
  if (value.includes("progress") || value === "occupied") return "blue";
  return "neutral";
}

export function statusLabel(status = "") {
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

export function AppLink({ href, children, className = "" }) {
  return <Link href={href} className={className}>{children}</Link>;
}

export function Notice({ children, tone = "info" }) {
  return (
    <div
      className={`notice notice-${tone}`}
      role={tone === "error" ? "alert" : "status"}
    >
      {children}
    </div>
  );
}

export function PageTitle({ eyebrow, title, description, action }) {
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
