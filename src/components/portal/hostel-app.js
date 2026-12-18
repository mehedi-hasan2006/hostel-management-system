"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { sectionConfig } from "@/lib/portal-config";
import { api, ApiError } from "@/lib/api";
import { apiPaths } from "@/lib/api-contract";
import { getListData, getRecordData } from "@/lib/api-response";
import { Badge, Button, Card, Field, Icon, SelectField } from "@/components/ui";
import {
  AppLink,
  getStatusTone,
  labelize,
  Logo,
  Notice,
  PageTitle,
  statusLabel,
} from "@/components/portal/shared";
import { AuthPage, PublicLanding } from "@/components/portal/public-pages";
import {
  AdminDashboard,
  StudentDashboard,
} from "@/components/portal/dashboard-pages";
import PortalLayout from "@/components/portal/portal-layout";

const noRecords = [];

function DataTable({ type, data, role, compact = false }) {
  const config = sectionConfig[type];
  if (!data.length)
    return (
      <div className="empty-state">
        <span className="empty-icon">
          <Icon name="search" size={22} />
        </span>
        <h3>এখানে এখনো কিছু নেই</h3>
        <p>অনুসন্ধান পরিবর্তন করুন অথবা নতুন তথ্য যোগ করুন।</p>
      </div>
    );
  const liveColumns =
    type === "students"
      ? [
          ["roll", "রোল"],
          ["name", "নাম"],
          ["department", "বিভাগ"],
          ["phone", "মোবাইল"],
          ...(data.some((record) => "registration_status" in record)
            ? [["registration_status", "নিবন্ধনের অবস্থা"]]
            : []),
          ["is_active", "অবস্থা"],
        ]
      : type === "rooms"
        ? [
            ["room_number", "কক্ষ নম্বর"],
            ["capacity", "ধারণক্ষমতা"],
            ["rent_per_seat", "প্রতি আসন ভাড়া"],
            ["status", "অবস্থা"],
          ]
        : type === "complaints"
          ? [
              ["id", "আইডি"],
              ["description", "অভিযোগ"],
              ["status", "অবস্থা"],
              ["created_at", "তারিখ"],
            ]
          : type === "feedback"
            ? [
                ["id", "আইডি"],
                ["description", "মতামত"],
                ["rating", "রেটিং"],
                ["created_at", "তারিখ"],
              ]
        : [];
  if (liveColumns.length === 0)
    return (
      <div className="empty-state">
        <h3>লাইভ API সমর্থিত নয়</h3>
        
      </div>
    );
  return (
    <div className="table-scroll">
      <table className={compact ? "compact-table" : ""}>
        <thead>
          <tr>
            {liveColumns.map(([, title]) => (
              <th key={title}>{title}</th>
            ))}
            <th>
              <span className="sr-only">কাজ</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {data.map((record) => {
            const identifier =
              type === "students"
                ? record.roll ?? record.id
                : record.id ?? record.room_id ?? record.room_number;
            const href =
              type === "students"
                ? `/admin/all-students/${encodeURIComponent(identifier)}`
                : `/${role}/${type}/${encodeURIComponent(identifier)}`;
            return (
              <tr key={identifier ?? JSON.stringify(record)}>
                {liveColumns.map(([key], index) => (
                  <td key={key}>
                    {key === "status" ||
                    key === "registration_status" ||
                    key === "is_active" ? (
                      <Badge
                        tone={
                          key === "is_active"
                            ? record[key]
                              ? "green"
                              : "neutral"
                            : getStatusTone(record[key] || "")
                        }
                      >
                        {typeof record[key] === "boolean"
                          ? record[key]
                            ? "সক্রিয়"
                            : "নিষ্ক্রিয়"
                          : statusLabel(record[key])}
                      </Badge>
                    ) : index === 0 ? (
                      <AppLink className="table-primary" href={href}>
                        {record[key]}
                      </AppLink>
                    ) : (
                      <span className={key === "email" ? "table-muted" : ""}>
                        {record[key]}
                      </span>
                    )}
                  </td>
                ))}
                <td className="table-action">
                  <AppLink
                    href={href}
                    className="row-action"
                    aria-label={`View ${config.singular}: ${record.name || record.subject || record.code || record.id}`}
                  >
                    <Icon name="chevron" size={16} />
                  </AppLink>
                </td>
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
  const [data, setData] = useState(noRecords);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setLoadError("");
      setData(noRecords);
      try {
        if (role === "admin" && type === "students") {
          const response = await api.request(apiPaths.admin.students);
          if (active) setData(getListData(response, "Students"));
        } else if (role === "admin" && type === "rooms") {
          const response = await api.request(apiPaths.admin.rooms);
          if (active) setData(getListData(response, "Rooms"));
        } else if (role === "admin" && type === "complaints") {
          const response = await api.request(apiPaths.admin.complaints);
          if (active) setData(getListData(response, "Complaints"));
        } else if (role === "admin" && type === "feedback") {
          const response = await api.request(apiPaths.admin.feedback);
          if (active) setData(getListData(response, "Feedback"));
        } else if (role === "student" && type === "complaints") {
          const response = await api.request(apiPaths.student.complaints);
          if (active) setData(getListData(response, "Complaints"));
        } else {
          setLoadError("এই ফিচারের লাইভ API contract backend থেকে এখনও যোগ হয়নি।");
        }
      } catch (error) {
        if (active) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "লাইভ তথ্য সংযুক্ত করা যায়নি।",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [role, type]);
  const filtered = useMemo(
    () =>
      data.filter((record) => {
        const matchesText = Object.values(record).some((value) =>
          String(value).toLowerCase().includes(query.toLowerCase()),
        );
        return (
          matchesText && (filter === "All statuses" || record.status === filter)
        );
      }),
    [data, filter, query],
  );
  const statusOptions = [
    "All statuses",
    ...new Set(
      data
        .map((item) => item.status)
        .filter((status) => typeof status === "string" && status.length > 0),
    ),
  ];
  const canAdd =
    role === "admin" && ["courses", "students", "rooms"].includes(type);
  return (
    <>
      <PageTitle
        eyebrow={role === "admin" ? "হল প্রশাসন" : "আপনার আবাসন"}
        title={config.title}
        description={config.description}
        action={
          role === "admin" && type === "rooms" ? (
            <Button href="/admin/rooms/new">
              <Icon name="plus" size={16} /> নতুন কক্ষ
            </Button>
          ) : canAdd && type === "students" ? (
            <Button href="/admin/students/new">
              <Icon name="plus" size={16} /> নতুন শিক্ষার্থী
            </Button>
          ) : null
        }
      />
      {loading && <Notice>লাইভ তথ্য আনা হচ্ছে...</Notice>}
      {loadError && <Notice tone="error">{loadError}</Notice>}
      <Card className="list-card">
        <div className="list-toolbar">
          <label className="search-field">
            <Icon name="search" size={17} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={`${config.title} খুঁজুন...`}
              aria-label={`${config.title} অনুসন্ধান`}
            />
          </label>
          <label className="filter-field">
            <span className="sr-only">অবস্থা অনুযায়ী ছাঁকুন</span>
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
            >
              {statusOptions.map((option) => (
                <option key={option} value={option}>
                  {option === "All statuses"
                    ? "সব অবস্থা"
                    : statusLabel(option)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <DataTable type={type} data={filtered} role={role} />
        {filtered.length > 0 && (
          <div className="list-footer">
            <span>
              <strong>{filtered.length}</strong> /{" "}
              <strong>{data.length}</strong>টি লাইভ তথ্য
            </span>
            <span>
              লাইভ API
            </span>
          </div>
        )}
      </Card>
    </>
  );
}

function ProfilePage({ role, onNotice }) {
  const [profile, setProfile] = useState(null);
  const [profileError, setProfileError] = useState(
    role === "admin"
      ? "Admin profile-এর লাইভ endpoint backend OpenAPI-তে নেই।"
      : "",
  );
  const [loading, setLoading] = useState(role === "student");

  useEffect(() => {
    if (role !== "student") return;
    let active = true;
    api
      .request(apiPaths.student.profile)
      .then((response) => {
        if (!active) return;
        setProfile(getRecordData(response, "profile"));
      })
      .catch((error) => {
        if (active) {
          setProfileError(
            error instanceof ApiError
              ? error.message
              : "লাইভ profile তথ্য পাওয়া যায়নি।",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [role]);

  const initialValues = {
    name: profile?.name || "",
    phone: profile?.phone || "",
    course: profile?.department || "",
    guardian_name: profile?.guardian_name || "",
    guardian_phone: profile?.guardian_phone || "",
    address: profile?.address || "",
  };
  return (
    <>
      <PageTitle
        eyebrow="আপনার অ্যাকাউন্ট"
        title="আমার প্রোফাইল"
        description="আপনার ব্যক্তিগত তথ্য দেখুন ও হালনাগাদ করুন।"
        action={
          <Button href={`/${role}/change-password`} variant="outline">
            পাসওয়ার্ড পরিবর্তন <Icon name="arrow" size={14} />
          </Button>
        }
      />
      {loading && <Notice>লাইভ profile তথ্য আনা হচ্ছে...</Notice>}
      {profileError && <Notice tone="error">{profileError}</Notice>}
      <Card className="form-card">
        <div className="profile-header">
          <span className="profile-avatar profile-avatar-large">
            {profile?.name?.slice(0, 2) || "নিব"}
          </span>
          <div>
            <h2>{profile?.name || "প্রোফাইল তথ্য পাওয়া যায়নি"}</h2>
            <p>
              {role === "admin"
                ? "Admin profile API backend contract-এ নেই"
                : profile?.department || "বিভাগের তথ্য পাওয়া যায়নি"}
            </p>
          </div>
          {typeof profile?.is_active === "boolean" && (
            <Badge tone={profile.is_active ? "green" : "neutral"}>
              {profile.is_active ? "সক্রিয়" : "নিষ্ক্রিয়"}
            </Badge>
          )}
        </div>
        {role === "student" && profile ? (
          <FormPanel
            key="student-profile-loaded"
            title="ব্যক্তিগত তথ্য"
            submitLabel="তথ্য সংরক্ষণ করুন"
            fields={[
              ["পূর্ণ নাম", "name", "text"],
              ["মোবাইল নম্বর", "phone", "tel"],
              ["বিভাগ", "course", "text"],
              ["অভিভাবকের নাম", "guardian_name", "text"],
              ["অভিভাবকের মোবাইল", "guardian_phone", "tel"],
              ["ঠিকানা", "address", "textarea"],
            ]}
            initialValues={initialValues}
            role={role}
            onNotice={onNotice}
            type="profile"
          />
        ) : (
          <Notice>
            {role === "admin"
              ? "Admin profile endpoint backend OpenAPI-তে নেই।"
              : profileError || "প্রোফাইল তথ্য লোড হলে সম্পাদনার ফর্ম দেখাবে।"}
          </Notice>
        )}
      </Card>
    </>
  );
}

function FormPanel({
  title,
  fields,
  submitLabel,
  onNotice,
  onSuccess,
  type,
  role,
  initialValues = {},
}) {
  return (
    <form
      className="form-panel"
      onSubmit={async (event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const password =
          event.currentTarget.elements.namedItem("newPassword") ||
          event.currentTarget.elements.namedItem("password");
        const confirmPassword =
          event.currentTarget.elements.namedItem("confirmPassword");
        if (
          password &&
          confirmPassword &&
          password.value !== confirmPassword.value
        ) {
          confirmPassword.setCustomValidity("পাসওয়ার্ড দুটি মিলছে না।");
          confirmPassword.reportValidity();
          confirmPassword.addEventListener(
            "input",
            () => confirmPassword.setCustomValidity(""),
            { once: true },
          );
          return;
        }
        try {
          if (type === "profile" && role === "student") {
            const response = await api.request(apiPaths.student.profile, {
              method: "PUT",
              body: {
                name: form.get("name") || null,
                department: form.get("course") || null,
                phone: form.get("phone") || null,
                guardian_name: form.get("guardian_name") || null,
                guardian_phone: form.get("guardian_phone") || null,
                address: form.get("address") || null,
              },
            });
            onNotice("প্রোফাইল সফলভাবে সংরক্ষণ হয়েছে।");
            if (onSuccess) onSuccess(response);
            return;
          }
          if (type === "complaints" && role === "student") {
            await api.request(apiPaths.student.complaints, {
              method: "POST",
              body: { description: form.get("description") },
            });
            onNotice("অভিযোগটি সফলভাবে জমা হয়েছে।");
            if (onSuccess) onSuccess();
            return;
          }
          if (type === "feedback" && role === "student") {
            await api.request(apiPaths.student.feedback, {
              method: "POST",
              body: {
                description: form.get("description"),
                rating: Number(String(form.get("rating")).split(" ")[0]),
              },
            });
            onNotice("আপনার মতামত সফলভাবে জমা হয়েছে।");
            if (onSuccess) onSuccess();
            return;
          }
          onNotice("এই ফর্মের লাইভ API contract backend থেকে এখনও যোগ হয়নি।", "info");
          if (onSuccess) onSuccess();
        } catch (error) {
          onNotice(
            error instanceof ApiError
              ? error.message
              : "তথ্যটি সংরক্ষণ করা যায়নি।",
            "error",
          );
        }
      }}
    >
      {title && (
        <div className="form-panel-heading">
          <h2>{title}</h2>
          <p>* চিহ্নিত ঘরগুলো পূরণ করা আবশ্যক।</p>
        </div>
      )}
      <div className="form-grid">
        {fields.map(([label, name, kind]) =>
          kind === "textarea" ? (
            <label className="field field-wide" key={name}>
              <span>{label} *</span>
              <textarea
                className="input textarea"
                name={name}
                rows={4}
                required
                defaultValue={initialValues[name] || ""}
                placeholder={`${label} লিখুন...`}
              />
            </label>
          ) : kind === "select" ? (
            <SelectField
              key={name}
              label={`${label} *`}
              name={name}
              required
              defaultValue={initialValues[name] || ""}
            >
              <option value="">নির্বাচন করুন</option>
              {(name === "status"
                ? type === "complaints"
                  ? ["Open", "In progress", "Resolved"]
                  : ["Pending", "Approved", "Rejected"]
                : name === "category"
                  ? [
                      "Maintenance",
                      "Facilities",
                      "Dining",
                      "Amenities",
                      "Other",
                    ]
                  : ["1 / 5", "2 / 5", "3 / 5", "4 / 5", "5 / 5"]
              ).map((option) => (
                <option key={option} value={option}>
                  {name === "status"
                    ? statusLabel(option)
                    : name === "rating"
                      ? `${option.replace(" / 5", "")} / ৫`
                      : {
                          Maintenance: "রক্ষণাবেক্ষণ",
                          Facilities: "সুবিধা",
                          Dining: "খাবার",
                          Amenities: "অন্যান্য সুবিধা",
                          Other: "অন্যান্য",
                        }[option] || option}
                </option>
              ))}
            </SelectField>
          ) : (
            <Field
              key={name}
              label={`${label} *`}
              name={name}
              type={kind}
              required
              defaultValue={initialValues[name] || ""}
              placeholder={label}
              autoComplete={name === "email" ? "email" : undefined}
            />
          ),
        )}
      </div>
      <div className="form-footer">
        <span>লাইভ API contract প্রয়োজন</span>
        <Button type="submit">
          {submitLabel} <Icon name="chevron" size={15} />
        </Button>
      </div>
    </form>
  );
}

function RecordFormPage({ role, type, isNew, onNotice }) {
  const config = sectionConfig[type];
  const isStudentForm = type === "students";
  const isRoomForm = type === "rooms";
  const [submitting, setSubmitting] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (!isNew || (!isStudentForm && !isRoomForm)) return;
    const form = new FormData(event.currentTarget);
    setSubmitting(true);
    try {
      if (isStudentForm) {
        await api.request(apiPaths.admin.students, {
          method: "POST",
          body: {
            name: form.get("name"),
            roll: Number(form.get("roll")),
            department: form.get("department"),
            phone: form.get("phone"),
            guardian_name: form.get("guardian_name") || null,
            guardian_phone: form.get("guardian_phone") || null,
            address: form.get("address") || null,
          },
        });
        onNotice("নতুন শিক্ষার্থী সফলভাবে তৈরি হয়েছে।");
        event.currentTarget.reset();
      } else {
        await api.request(apiPaths.admin.rooms, {
          method: "POST",
          body: {
            building_name: form.get("building_name"),
            floor: form.get("floor"),
            room_number: form.get("room_number"),
            capacity: Number(form.get("capacity")),
            rent_per_seat: Number(form.get("rent_per_seat")),
            room_type: form.get("room_type"),
          },
        });
        onNotice("নতুন কক্ষ সফলভাবে তৈরি হয়েছে।");
        event.currentTarget.reset();
      }
    } catch (error) {
      onNotice(
        error instanceof Error ? error.message : "তথ্য সংরক্ষণ করা যায়নি।",
        "error",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="breadcrumbs">
        <AppLink href={`/${role}/${type}`}>{config.title}</AppLink>
        <Icon name="chevron" size={13} />
        <span>{isNew ? `নতুন ${config.singular}` : "তথ্য সম্পাদনা"}</span>
      </div>
      <PageTitle
        eyebrow={`${config.title} · ${isNew ? "নতুন তথ্য" : "সম্পাদনা"}`}
        title={isNew ? `নতুন ${config.singular}` : "তথ্য সম্পাদনা"}
        description={config.description}
      />
      <Card className="form-card">
        {isStudentForm || isRoomForm ? (
          <form className="form-panel" onSubmit={submit}>
            <div className="form-grid">
              {isStudentForm ? (
                <>
                  <Field label="পূর্ণ নাম *" name="name" required placeholder="শিক্ষার্থীর নাম" />
                  <Field label="রোল *" name="roll" type="number" min="1" required placeholder="রোল নম্বর" />
                  <Field label="বিভাগ *" name="department" required placeholder="যেমন: CST" />
                  <Field label="মোবাইল *" name="phone" required placeholder="০১XXXXXXXXX" />
                  <Field label="অভিভাবকের নাম" name="guardian_name" placeholder="অভিভাবকের নাম" />
                  <Field label="অভিভাবকের মোবাইল" name="guardian_phone" placeholder="মোবাইল নম্বর" />
                  <Field label="ঠিকানা" name="address" placeholder="ঠিকানা" />
                </>
              ) : (
                <>
                  <Field label="হলের নাম *" name="building_name" required placeholder="যেমন: শহীদ মিনার হল" />
                  <Field label="তলা *" name="floor" required placeholder="যেমন: ২" />
                  <Field label="কক্ষ নম্বর *" name="room_number" required placeholder="যেমন: 201" />
                  <Field label="ধারণক্ষমতা *" name="capacity" type="number" min="1" required placeholder="ধারণক্ষমতা" />
                  <Field label="প্রতি আসন ভাড়া *" name="rent_per_seat" type="number" min="0" step="0.01" required placeholder="ভাড়া" />
                  <SelectField label="কক্ষের ধরন *" name="room_type" required>
                    <option value="">নির্বাচন করুন</option>
                    <option value="Single">একক</option>
                    <option value="Double">দ্বৈত</option>
                    <option value="Dormitory">ডরমিটরি</option>
                  </SelectField>
                </>
              )}
            </div>
            <div className="form-footer">
              <span>লাইভ POST API</span>
              <Button type="submit" disabled={submitting}>
                {submitting ? "সংরক্ষণ হচ্ছে..." : isNew ? "তৈরি করুন" : "হালনাগাদ করুন"} <Icon name="chevron" size={15} />
              </Button>
            </div>
          </form>
        ) : (
          <>
            <Notice>
              {isNew
                ? "এই বিভাগের create API backend OpenAPI-তে নেই।"
                : "এই বিভাগের update API backend OpenAPI-তে নেই।"}
            </Notice>
            <div className="empty-state">
              <h3>Backend API contract প্রয়োজন</h3>
              <p>অনুমোদিত endpoint ও request schema না আসা পর্যন্ত কোনো পরিবর্তন পাঠানো হবে না।</p>
            </div>
          </>
        )}
      </Card>
    </>
  );
}

function RecordDetails({ role, type, id, onNotice }) {
  const config = sectionConfig[type];
  const [record, setRecord] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        if (role === "student" && type === "complaints") {
          const response = await api.request(apiPaths.student.complaints);
          const records = getListData(response, "Complaints");
          const found = records.find((item) => String(item.id) === String(id));
          if (active) {
            setRecord(found || null);
            setStatus(found?.status || "Pending");
          }
        } else if (role === "admin" && type === "complaints") {
          const response = await api.request(apiPaths.admin.complaints);
          const records = getListData(response, "Complaints");
          const found = records.find((item) => String(item.id) === String(id));
          if (active) {
            setRecord(found || null);
            setStatus(found?.status || "Pending");
          }
        } else if (role === "admin" && type === "students") {
          const response = await api.request(apiPaths.admin.studentByRoll(id));
          if (active) setRecord(getRecordData(response, "student"));
        } else if (role === "admin" && type === "rooms") {
          const response = await api.request(apiPaths.admin.rooms);
          const records = getListData(response, "Rooms");
          const found = records.find(
            (item) =>
              String(item.id ?? item.room_id ?? item.room_number) === String(id),
          );
          if (active) setRecord(found || null);
        }
      } catch (error) {
        if (active)
          onNotice(
            error instanceof Error ? error.message : "তথ্য পাওয়া যায়নি।",
            "error",
          );
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [role, type, id, onNotice]);

  if (loading) return <Notice>লাইভ বিস্তারিত তথ্য আনা হচ্ছে...</Notice>;
  if (!record)
    return (
      <Card className="not-found">
        <h2>লাইভ বিস্তারিত তথ্য নেই</h2>
        <p>এই বিভাগটির backend detail endpoint ও response contract যুক্ত করুন।</p>
        <Button href={`/${role}/${type}`} variant="outline">
          {config.title} তালিকায় ফিরুন
        </Button>
      </Card>
    );
  const canEdit =
    role === "admin" && ["courses", "students", "rooms"].includes(type);
  const canDelete = role === "admin" && type === "courses";
  const recordTitle =
    record.name ||
    record.subject ||
    record.room_number ||
    record.roll ||
    record.id ||
    id;
  return (
    <>
      <div className="breadcrumbs">
        <AppLink href={`/${role}/${type}`}>{config.title}</AppLink>
        <Icon name="chevron" size={13} />
        <span>{recordTitle}</span>
      </div>
      <PageTitle
        eyebrow={config.title}
        title={recordTitle}
        description={`${config.singular}র বিস্তারিত তথ্য।`}
        action={
          canEdit && (
            <Button href={`/${role}/${type}/${id}/edit`} variant="outline">
              তথ্য সম্পাদনা <Icon name="arrow" size={14} />
            </Button>
          )
        }
      />
      {type === "complaints" ? (
        <Notice tone="success">লাইভ অভিযোগ তথ্য ও অবস্থা সংযুক্ত আছে।</Notice>
      ) : (
        <Notice>এই বিভাগের লাইভ detail এবং status update API যোগ হয়নি।</Notice>
      )}
      <div className="detail-grid">
        <Card className="detail-card">
          <div className="detail-card-heading">
            <div>
              <p className="eyebrow">তথ্যের সারাংশ</p>
              <h2>এক নজরে</h2>
            </div>
            {record.status && (
              <Badge tone={getStatusTone(status)}>{statusLabel(status)}</Badge>
            )}
          </div>
          <dl className="detail-list">
            {Object.entries(record)
              .filter(
                ([key]) =>
                  key !== "id" &&
                  key !== "status" &&
                  !/(password|token|secret|credential)/i.test(key),
              )
              .map(([key, value]) => (
                <div key={key}>
                  <dt>
                    {{
                      name: "নাম",
                      email: "ইমেইল",
                      course: "কোর্স",
                      room: "কক্ষ",
                      code: "কোড",
                      students: "শিক্ষার্থী",
                      duration: "মেয়াদ",
                      block: "হল",
                      capacity: "ধারণক্ষমতা",
                      occupants: "আবাসিক",
                      submitted: "জমার তারিখ",
                      subject: "বিষয়",
                      category: "ধরন",
                      rating: "রেটিং",
                    }[key] || labelize(key)}
                  </dt>
                  <dd>{value}</dd>
                </div>
              ))}
          </dl>
        </Card>
        <Card className="detail-side-card">
          <span className="detail-icon">
            <Icon
              name={
                type === "rooms"
                  ? "bed"
                  : type === "complaints"
                    ? "message"
                    : type === "feedback"
                      ? "star"
                      : "clipboard"
              }
              size={21}
            />
          </span>
          <p className="eyebrow">দ্রুত কাজ</p>
          <h2>কাজ এগিয়ে নিন।</h2>
          {role === "admin" &&
            ["complaints", "registrations"].includes(type) && (
              <label className="field status-control">
                <span>অবস্থা পরিবর্তন</span>
                <select
                  className="input"
                  value={status}
                  onChange={async (event) => {
                    const nextStatus = event.target.value;
                    setStatus(event.target.value);
                    if (role === "admin" && type === "complaints") {
                      try {
                        await api.request(apiPaths.admin.complaintStatus(id), {
                          method: "PATCH",
                          body: { status: nextStatus === "Resolved" ? "Resolved" : "Pending" },
                        });
                        onNotice("অভিযোগের অবস্থা আপডেট হয়েছে।");
                      } catch (error) {
                        setStatus(record?.status || "Pending");
                        onNotice(
                          error instanceof Error
                            ? error.message
                            : "অবস্থা আপডেট করা যায়নি।",
                          "error",
                        );
                      }
                    } else {
                      onNotice(
                        `অবস্থা “${statusLabel(nextStatus)}” হিসেবে দেখানো হচ্ছে। কোনো পরিবর্তন পাঠানো হয়নি।`,
                        "info",
                      );
                    }
                  }}
                >
                  {type === "complaints" ? (
                    <>
                      <option value="Pending">অপেক্ষমাণ</option>
                      <option value="Resolved">সমাধান হয়েছে</option>
                    </>
                  ) : (
                    <>
                      <option value="Open">নতুন</option>
                      <option value="In progress">চলমান</option>
                      <option value="Resolved">সমাধান হয়েছে</option>
                      <option value="Pending">অপেক্ষমাণ</option>
                  <option value="Approved">অনুমোদিত</option>
                  <option value="Rejected">বাতিল</option>
                    </>
                  )}
                </select>
              </label>
            )}
          <AppLink className="detail-side-link" href={`/${role}/${type}`}>
            {config.title} তালিকায় ফিরুন <Icon name="chevron" size={15} />
          </AppLink>
          {canEdit && (
            <AppLink
              className="detail-side-link"
              href={`/${role}/${type}/${id}/edit`}
            >
              তথ্য সম্পাদনা <Icon name="chevron" size={15} />
            </AppLink>
          )}
          {canDelete && (
            <Button
              type="button"
              variant="text"
              className="delete-link"
              onClick={() => setConfirmDelete(true)}
            >
              কোর্স মুছে ফেলুন <Icon name="arrow" size={14} />
            </Button>
          )}
          {confirmDelete && (
            <div className="confirm-box" role="alert">
              <strong>এই তথ্য মুছে ফেলবেন?</strong>
              <p>এই action-এর লাইভ delete API এখনো নেই।</p>
              <div>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setConfirmDelete(false)}
                >
                  না, রাখুন
                </Button>
                <Button
                  type="button"
                  variant="danger"
                  onClick={() => {
                    setConfirmDelete(false);
                    onNotice(
                      "Delete API সংযুক্ত না থাকায় কোনো তথ্য মুছে যায়নি।",
                    );
                  }}
                >
                  হ্যাঁ, মুছুন
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    </>
  );
}

function StudentRoom() {
  const [room, setRoom] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const hasAssignedRoom = Boolean(
    room?.room_number || room?.room_id || room?.id || room?.building_name,
  );

  useEffect(() => {
    let active = true;
    api
      .request(apiPaths.student.room)
      .then((response) => {
        if (active) setRoom(getRecordData(response, "room"));
      })
      .catch((error) => {
        if (active) {
          setLoadError(
            error instanceof ApiError
              ? error.message
              : "কক্ষের তথ্য পাওয়া যায়নি।",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <PageTitle
        eyebrow="আপনার ক্যাম্পাস নিবাস"
        title="আমার কক্ষ"
        description="হলে আপনার থাকার জায়গার প্রয়োজনীয় তথ্য।"
      />
      {loading && <Notice>লাইভ কক্ষ তথ্য আনা হচ্ছে...</Notice>}
      {loadError && <Notice tone="error">{loadError}</Notice>}
      <div className="room-detail-layout">
        <Card className="room-feature">
          <div className="room-illustration">
            <div className="room-window">
              <span />
              <span />
              <span />
              <span />
            </div>
            <div className="room-bed">
              <i />
              <b />
            </div>
            <div className="room-plant">✳</div>
            <span className="room-art-label">আপনার নতুন অধ্যায়ের ঠিকানা</span>
          </div>
          <div className="room-info">
            <div>
              <p className="eyebrow">আপনার কক্ষ</p>
              <h2>{room?.room_number ? `কক্ষ ${room.room_number}` : "তথ্য অনুপস্থিত"}</h2>
              <p>{room?.building_name || room?.block || "কক্ষ বরাদ্দ API থেকে তথ্য দেখানো হবে"}</p>
            </div>
            <Badge tone={hasAssignedRoom ? "green" : "neutral"}>
              {hasAssignedRoom
                ? "বরাদ্দকৃত"
                : loadError
                  ? "তথ্য পাওয়া যায়নি"
                  : "বরাদ্দ নেই"}
            </Badge>
          </div>
        </Card>
        <Card className="room-facts">
          <p className="eyebrow">কক্ষের বিস্তারিত</p>
          <h2>আপনার আপন ঠিকানা।</h2>
          <dl className="detail-list">
            <div>
              <dt>হল</dt>
              <dd>{room?.building_name || room?.block || "—"}</dd>
            </div>
            <div>
              <dt>কক্ষ নম্বর</dt>
              <dd>{room?.room_number || "—"}</dd>
            </div>
            <div>
              <dt>তলা</dt>
              <dd>{room?.floor || "—"}</dd>
            </div>
            <div>
              <dt>কক্ষের ধরন</dt>
              <dd>{room?.room_type || "—"}</dd>
            </div>
            <div>
              <dt>রুমমেট</dt>
              <dd>—</dd>
            </div>
          </dl>
          <p className="room-contract-note">
            শিক্ষার্থী ও কক্ষ API যুক্ত হলে রুমমেটের তথ্য এবং হলের নীতিমালা
            এখানে দেখা যাবে।
          </p>
        </Card>
      </div>
    </>
  );
}

function FeedbackConfirmation({ role }) {
  const submitted = useSearchParams().get("submitted") === "1";
  if (!submitted) {
    return (
      <Card className="not-found">
        <h2>কোনো মতামত জমার নিশ্চিত তথ্য নেই</h2>
        <p>মতামত জমা দিয়ে সফল বার্তা পাওয়ার পর এই পৃষ্ঠা দেখুন।</p>
        <Button href="/student/feedback/new">মতামত জমা দিন</Button>
      </Card>
    );
  }

  return (
    <Card className="confirmation-card">
      <span className="confirmation-icon">
        <Icon name="check" size={27} />
      </span>
      <p className="eyebrow">মতামত জানানোর জন্য ধন্যবাদ</p>
      <h2>আপনার মতামতেই হল হবে আরও ভালো।</h2>
      <p>
        আপনার মতামত গ্রহণ করা হয়েছে। আগের মতামতের তালিকা দেখাতে আলাদা backend endpoint প্রয়োজন।
      </p>
      <div className="confirmation-actions">
        <Button href="/student" variant="outline">
          আমার হোমে ফিরুন
        </Button>
        <Button href="/student/feedback/new">
          আরও মতামত দিন <Icon name="chevron" size={14} />
        </Button>
      </div>
      {role === "admin" && (
        <AppLink href="/admin/feedback">
          মতামত তালিকায় ফিরুন <Icon name="chevron" size={14} />
        </AppLink>
      )}
    </Card>
  );
}

function AdminProfilePages({ path, role, onNotice }) {
  if (path.endsWith("change-password")) {
    return (
      <>
        <PageTitle
          eyebrow="অ্যাকাউন্ট নিরাপত্তা"
          title="পাসওয়ার্ড পরিবর্তন"
          description="আপনার অ্যাকাউন্টের জন্য নতুন পাসওয়ার্ড নির্ধারণ করুন।"
        />
        <Notice>
          পাসওয়ার্ড পরিবর্তন endpoint backend OpenAPI-তে নেই।
        </Notice>
        <Card className="form-card">
          <FormPanel
            title="নতুন পাসওয়ার্ড"
            fields={[
              ["বর্তমান পাসওয়ার্ড", "currentPassword", "password"],
              ["নতুন পাসওয়ার্ড", "newPassword", "password"],
              ["নতুন পাসওয়ার্ড নিশ্চিত করুন", "confirmPassword", "password"],
            ]}
            submitLabel="পাসওয়ার্ড পরিবর্তন"
            onNotice={onNotice}
          />
        </Card>
      </>
    );
  }
  return <ProfilePage role={role} onNotice={onNotice} />;
}

function AdminGuardMessage({ expired }) {
  return (
    <main className="auth-message-page">
      <Card className="auth-message-card">
        <span className={`auth-message-icon ${expired ? "icon-amber" : ""}`}>
          <Icon name={expired ? "clock" : "settings"} size={24} />
        </span>
        <p className="eyebrow">অ্যাকাউন্টে প্রবেশ</p>
        <h1>
          {expired
            ? "আপনার সেশনের মেয়াদ শেষ হয়েছে।"
            : "এই পৃষ্ঠাটি অনুমোদিত ব্যবহারকারীদের জন্য।"}
        </h1>
        <p>
          {expired
            ? "চালিয়ে যেতে আবার লগইন করুন। ব্যাকএন্ড আপনার সেশন যাচাই ও টোকেন রিফ্রেশ করবে।"
            : "চালিয়ে যেতে অনুমোদিত অ্যাকাউন্ট দিয়ে লগইন করুন। ব্যাকএন্ড ব্যবহারকারীর ভূমিকা যাচাই করবে।"}
        </p>
        <div className="confirmation-actions">
          <Button href="/student/login" variant="outline">
            শিক্ষার্থী লগইন
          </Button>
          <Button href="/admin/login">
            প্রশাসনিক লগইন <Icon name="chevron" size={14} />
          </Button>
        </div>
      </Card>
    </main>
  );
}

function PageContent({ pathname, onNotice, onFeedbackComplete }) {
  const parts = pathname.split("/").filter(Boolean);
  const role =
    parts[0] === "admin" ? "admin" : parts[0] === "student" ? "student" : null;
  const page =
    parts[1] === "all-students" ? "students" : parts[1] || "dashboard";
  const [liveStudents, setLiveStudents] = useState([]);
  const [liveRooms, setLiveRooms] = useState([]);
  const [liveProfile, setLiveProfile] = useState(null);
  const [liveProfileError, setLiveProfileError] = useState("");
  const [dashboardLoading, setDashboardLoading] = useState(true);
  const [dashboardError, setDashboardError] = useState("");
  const [studentProfileLoading, setStudentProfileLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function loadDashboardData() {
      if (role === "admin" && page === "dashboard") {
        try {
          const [studentsResponse, roomsResponse] = await Promise.all([
            api.request(apiPaths.admin.students),
            api.request(apiPaths.admin.rooms),
          ]);
          if (!active) return;
          setLiveStudents(getListData(studentsResponse, "Students"));
          setLiveRooms(getListData(roomsResponse, "Rooms"));
          setDashboardError("");
        } catch (error) {
          if (!active) return;
          setLiveStudents([]);
          setLiveRooms([]);
          setDashboardError(
            error instanceof Error
              ? error.message
              : "ড্যাশবোর্ডের লাইভ তথ্য আনা যায়নি।",
          );
        } finally {
          if (active) setDashboardLoading(false);
        }
      } else if (role === "student" && page === "dashboard") {
        setStudentProfileLoading(true);
        try {
          const response = await api.request(apiPaths.student.profile);
          if (active) setLiveProfile(getRecordData(response, "profile"));
        } catch (error) {
          if (active) {
            setLiveProfileError(
              error instanceof Error
                ? error.message
                : "লাইভ profile তথ্য পাওয়া যায়নি।",
            );
          }
        } finally {
          if (active) setStudentProfileLoading(false);
        }
      }
    }
    loadDashboardData();
    return () => {
      active = false;
    };
  }, [role, page]);

  if (parts[0] === "auth") {
    return (
      <AuthPage
        type={parts[1] || "login"}
        role="student"
        setNotice={onNotice}
      />
    );
  }
  if (parts[0] === "unauthorized") return <AdminGuardMessage />;
  if (parts[0] === "session-expired") return <AdminGuardMessage expired />;
  if (parts[0] === "admin" && page === "login")
    return <AuthPage type="login" role="admin" setNotice={onNotice} />;
  if (parts[0] === "student" && page === "login")
    return <AuthPage type="login" role="student" setNotice={onNotice} />;
  if (!role) return <PublicLanding />;
  if (page === "dashboard" || parts.length === 1)
    return role === "admin" ? (
      <AdminDashboard
        students={liveStudents}
        rooms={liveRooms}
        DataTableComponent={DataTable}
        loading={dashboardLoading}
        error={dashboardError}
      />
    ) : (
      <StudentDashboard
        profile={liveProfile}
        profileError={liveProfileError}
        loading={studentProfileLoading}
      />
    );
  if (role === "admin" && page === "profile")
    return <ProfilePage role={role} onNotice={onNotice} />;
  if (role === "admin" && page === "change-password")
    return (
      <AdminProfilePages path={pathname} role={role} onNotice={onNotice} />
    );
  if (role === "student" && page === "profile")
    return <ProfilePage role={role} onNotice={onNotice} />;
  if (role === "student" && page === "change-password")
    return (
      <AdminProfilePages path={pathname} role={role} onNotice={onNotice} />
    );
  if (role === "student" && page === "room") return <StudentRoom />;
  if (role === "student" && page === "feedback" && parts[2] === "confirmation")
    return <FeedbackConfirmation role={role} />;
  if (role === "student" && page === "feedback" && parts[2] === "new")
    return (
      <>
        <PageTitle
          eyebrow="আপনার আবাসন"
          title="হলকে মতামত জানান"
          description="কোন বিষয়টি ভালো লাগছে, আর কী আরও ভালো হতে পারে—জানান।"
        />
        <Card className="form-card">
          <FormPanel
            title="আপনার মতামত"
            fields={[
              ["রেটিং", "rating", "select"],
              ["আপনার কথা", "description", "textarea"],
            ]}
            submitLabel="মতামত জমা দিন"
            onNotice={onNotice}
            onSuccess={onFeedbackComplete}
            type="feedback"
          />
        </Card>
      </>
    );
  if (role === "student" && page === "feedback")
    return (
      <>
        <PageTitle
          eyebrow="আপনার আবাসন"
          title="মতামত"
          description="আপনার মতামতেই হলের জীবন আরও সুন্দর হবে।"
          action={
            <Button href="/student/feedback/new">
              <Icon name="plus" size={16} /> মতামত দিন
            </Button>
          }
        />
        <Card className="confirmation-card feedback-empty">
          <span className="confirmation-icon">
            <Icon name="star" size={24} />
          </span>
          <h2>আপনার মতামতের অপেক্ষায়।</h2>
          <p>
            হল প্রশাসনের সঙ্গে আপনার কথা ভাগ করে নিন। API যুক্ত হলে আগের মতামত
            এখানেই দেখা যাবে।
          </p>
          <Button href="/student/feedback/new">
            মতামত লিখুন <Icon name="chevron" size={14} />
          </Button>
        </Card>
      </>
    );
  if (role === "student" && page === "complaints" && parts[2] === "new")
    return (
      <>
        <PageTitle
          eyebrow="আপনার আবাসন"
          title="সমস্যার কথা জানান"
          description="হলের কোন বিষয়ে সহায়তা প্রয়োজন, প্রশাসনকে জানান।"
        />
        <Card className="form-card">
          <FormPanel
            title="সমস্যার বিবরণ"
            fields={[
              ["কী সমস্যা হচ্ছে?", "description", "textarea"],
            ]}
            submitLabel="অনুরোধ পাঠান"
            onNotice={onNotice}
            type="complaints"
            role={role}
          />
        </Card>
        <div className="quick-categories">
          <span>সাধারণ অনুরোধ</span>
          <Badge>রক্ষণাবেক্ষণ</Badge>
          <Badge>সুবিধা</Badge>
          <Badge>খাবার</Badge>
          <Badge>অন্যান্য</Badge>
        </div>
      </>
    );
  if (role === "student" && page === "complaints" && parts.length > 2)
    return (
      <RecordDetails
        key={`student-${parts[2]}`}
        role={role}
        type="complaints"
        id={parts[2]}
        onNotice={onNotice}
      />
    );
  if (role === "student" && page === "complaints")
    return <ListingPage role={role} type="complaints" />;
  if (role === "admin" && sectionConfig[page]) {
    if (parts[2] === "new" || parts[3] === "edit")
      return (
        <RecordFormPage
          role={role}
          type={page}
          isNew={parts[2] === "new"}
          onNotice={onNotice}
        />
      );
    if (parts[2])
      return (
        <RecordDetails
          key={`admin-${page}-${parts[2]}`}
          role={role}
          type={page}
          id={parts[2]}
          onNotice={onNotice}
        />
      );
    return <ListingPage role={role} type={page} />;
  }
  return (
    <Card className="not-found">
      <span className="not-found-number">৪০৪</span>
      <h2>পৃষ্ঠাটি পাওয়া যায়নি।</h2>
      <p>আপনার হোম পেজে ফিরে প্রয়োজনীয় তথ্য খুঁজে নিন।</p>
      <Button href={`/${role}`}>
        হোমে ফিরুন <Icon name="chevron" size={14} />
      </Button>
    </Card>
  );
}

export default function HostelAppShell() {
  const pathname = usePathname();
  const router = useRouter();
  const [noticeState, setNoticeState] = useState({
    pathname: "",
    message: "",
    tone: "info",
  });
  const notice = noticeState.pathname === pathname ? noticeState.message : "";
  const noticeTone =
    noticeState.pathname === pathname ? noticeState.tone : "info";
  const setNotice = useCallback(
    (message, tone = "success") =>
      setNoticeState({ pathname, message, tone }),
    [pathname],
  );
  const isPublic =
    pathname === "/" ||
    pathname.startsWith("/auth/") ||
    pathname === "/admin/login" ||
    pathname === "/admin/forgot-password" ||
    pathname === "/student/login" ||
    pathname === "/unauthorized" ||
    pathname === "/session-expired";
  if (isPublic) {
    if (pathname === "/") return <PublicLanding />;
    if (pathname === "/unauthorized" || pathname === "/session-expired")
      return <AdminGuardMessage expired={pathname === "/session-expired"} />;
    const parts = pathname.split("/").filter(Boolean);
    const type =
      parts[0] === "auth"
        ? parts[1]
        : pathname.endsWith("forgot-password")
          ? "forgot-password"
          : "login";
    const role = pathname.startsWith("/admin") ? "admin" : "student";
    return (
      <AuthPage
        type={type || "login"}
        role={role}
        notice={notice}
        noticeTone={noticeTone}
        setNotice={setNotice}
      />
    );
  }
  const role = pathname.startsWith("/admin") ? "admin" : "student";
  return (
    <PortalLayout
      pathname={pathname}
      role={role}
      notice={notice}
      noticeTone={noticeTone}
    >
      <PageContent
        key={pathname}
        pathname={pathname}
        onNotice={setNotice}
        onFeedbackComplete={() =>
          router.push("/student/feedback/confirmation?submitted=1")
        }
      />
    </PortalLayout>
  );
}
