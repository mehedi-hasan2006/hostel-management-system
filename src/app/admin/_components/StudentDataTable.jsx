"use client";

import { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui";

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
  full_name: "নাম",
  student_name: "নাম",
  mobile: "মোবাইল",
};

function formatValue(value) {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  if (typeof value === "boolean") {
    return value ? "হ্যাঁ" : "না";
  }

  if (typeof value === "object") {
    return JSON.stringify(value);
  }

  return String(value);
}

export default function StudentDataTable({ data }) {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  // Collect every field sent by the API, including fields added later.
  const columns = [];
  data.forEach((student) => {
    Object.keys(student).forEach((key) => {
      if (!columns.includes(key)) {
        columns.push(key);
      }
    });
  });

  const preferredColumns = [
    "id",
    "roll",
    "name",
    "full_name",
    "student_name",
    "phone",
    "mobile",
  ];
  const orderedColumns = [
    ...preferredColumns.filter((key) => columns.includes(key)),
    ...columns.filter((key) => !preferredColumns.includes(key)),
  ];

  const hasActiveStatus = columns.includes("is_active");
  const filteredStudents = data.filter((student) => {
    const searchText = Object.values(student)
      .map(formatValue)
      .join(" ")
      .toLowerCase();
    const matchesQuery = searchText.includes(query.toLowerCase());
    const matchesStatus =
      status === "all" || String(student.is_active) === status;

    return matchesQuery && matchesStatus;
  });

  return (
    <>
      <div className="list-toolbar">
        <label className="search-field">
          <Icon name="search" size={17} />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="শিক্ষার্থীর তথ্য দিয়ে খুঁজুন"
            aria-label="শিক্ষার্থী অনুসন্ধান"
          />
        </label>
        {hasActiveStatus && (
          <label className="filter-field">
            <span className="sr-only">অ্যাকাউন্ট অবস্থা অনুযায়ী ছাঁকুন</span>
            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="all">সব অবস্থা</option>
              <option value="true">সক্রিয়</option>
              <option value="false">নিষ্ক্রিয়</option>
            </select>
          </label>
        )}
      </div>

      {filteredStudents.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon"><Icon name="search" size={22} /></span>
          <h3>কোনো শিক্ষার্থী পাওয়া যায়নি</h3>
          <p>অনুসন্ধানের শব্দ বা অবস্থা ফিল্টার পরিবর্তন করে দেখুন।</p>
        </div>
      ) : (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {orderedColumns.map((key) => (
                  <th key={key}>{fieldLabels[key] || key.replace(/_/g, " ")}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student, index) => (
                <tr key={student.id ?? `${student.roll ?? "student"}-${index}`}>
                  {orderedColumns.map((key) => {
                    const isNameColumn = ["name"].includes(key);
                    const identifier = student.roll ?? student.id;

                    return (
                      <td key={key}>
                        {isNameColumn && identifier ? (
                          <Link
                            className="table-primary"
                            href={`/admin/all-students/${encodeURIComponent(identifier)}`}
                            aria-label={`${formatValue(student[key])} শিক্ষার্থীর বিস্তারিত দেখুন`}
                          >
                            {formatValue(student[key])}
                          </Link>
                        ) : (
                          formatValue(student[key])
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="list-footer">
        <span>
          <strong>{filteredStudents.length}</strong> /{" "}
          <strong>{data.length}</strong> জন শিক্ষার্থী
        </span>
        <span>লাইভ API তথ্য</span>
      </div>
    </>
  );
}
