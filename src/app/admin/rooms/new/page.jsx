"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import PortalLayout from "@/components/portal/portal-layout";
import { Notice, PageTitle } from "@/components/portal/shared";
import { Button, Card, Icon, SelectField } from "@/components/ui";
import { ApiError, api } from "@/lib/api";

const initialValues = {
  roomNumber: "",
  block: "",
  floor: "",
  capacity: "2",
  rentPerSeat: "",
  roomType: "শেয়ার্ড",
  status: "Available",
};

function getFieldErrors(error) {
  const details = error?.details;
  const source = details?.errors ?? details?.detail ?? details?.fields ?? null;

  if (Array.isArray(source)) {
    return source.reduce((result, item) => {
      if (item?.field) result[item.field] = item.message || "সঠিক তথ্য দিন।";
      return result;
    }, {});
  }

  if (source && typeof source === "object") {
    return Object.entries(source).reduce((result, [key, value]) => {
      const fieldName =
        {
          room_number: "roomNumber",
          rent_per_seat: "rentPerSeat",
          room_type: "roomType",
        }[key] || key;
      result[fieldName] = Array.isArray(value) ? value[0] : String(value);
      return result;
    }, {});
  }

  return {};
}

export default function NewRoomAdd() {
  const router = useRouter();
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function updateValue(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: "" }));
    setServerError("");
    setSuccessMessage("");
  }

  function validate() {
    const nextErrors = {};
    if (!values.roomNumber.trim()) {
      nextErrors.roomNumber = "কক্ষ নম্বর লিখুন।";
    }
    if (!values.block.trim()) {
      nextErrors.block = "হলের নাম বা বিল্ডিং লিখুন।";
    }
    if (
      values.floor &&
      (!Number.isInteger(Number(values.floor)) || Number(values.floor) < 0)
    ) {
      nextErrors.floor = "তলা একটি সঠিক সংখ্যা হতে হবে।";
    }
    if (
      !Number.isInteger(Number(values.capacity)) ||
      Number(values.capacity) < 1 ||
      Number(values.capacity) > 12
    ) {
      nextErrors.capacity = "ধারণক্ষমতা ১ থেকে ১২-এর মধ্যে হতে হবে।";
    }
    if (
      !values.rentPerSeat.trim() ||
      !Number.isFinite(Number(values.rentPerSeat)) ||
      Number(values.rentPerSeat) <= 0
    ) {
      nextErrors.rentPerSeat = "প্রতি আসনের ভাড়া একটি ধনাত্মক সংখ্যা হতে হবে।";
    }
    return nextErrors;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSuccessMessage("");
    setServerError("");

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setServerError("ফর্মের তথ্য যাচাই করুন। লাল চিহ্নিত ঘরগুলো পূরণ করুন।");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        room_number: values.roomNumber.trim(),
        block: values.block.trim(),
        floor: values.floor ? Number(values.floor) : null,
        capacity: Number(values.capacity),
        rent_per_seat: Number(values.rentPerSeat),
        room_type: values.roomType,
        status: values.status,
      };

      //  POST /rooms creates a room.
      const created = await api.request("/admin/rooms", {
        method: "POST",
        body: payload,
      });

      const createdId =
        created?.id ?? created?.room_id ?? created?.data?.id;

      setSuccessMessage("নতুন কক্ষ সফলভাবে যোগ হয়েছে।");
      setValues(initialValues);
      router.refresh();

      if (createdId) {
        window.setTimeout(() => {
          router.push(`/admin/rooms/${encodeURIComponent(createdId)}`);
        }, 700);
      }
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.status === 401) {
          setServerError("আপনার সেশন শেষ হয়ে গেছে। আবার লগইন করুন।");
        } else if (error.status === 403) {
          setServerError("নতুন কক্ষ যোগ করার অনুমতি আপনার নেই।");
        } else if (error.status === 409) {
          setServerError("একই নাম বা নম্বরের কক্ষ আগে থেকেই থাকতে পারে।");
        } else if (error.status === 422) {
          setServerError("সার্ভার জমা দেওয়া তথ্য গ্রহণ করেনি। নিচের ভুলগুলো সংশোধন করুন।");
          setErrors((current) => ({ ...current, ...getFieldErrors(error) }));
        } else if (error.status === 404) {
          setServerError("কক্ষ তৈরির API পাওয়া যায়নি। Backend endpoint যাচাই করুন।");
        } else {
          setServerError(error.message || "কক্ষ যোগ করা যায়নি। আবার চেষ্টা করুন।");
        }
      } else if (error instanceof TypeError) {
        setServerError("Backend-এর সাথে সংযোগ করা যাচ্ছে না। API server ও URL যাচাই করুন।");
      } else {
        setServerError("অপ্রত্যাশিত সমস্যা হয়েছে। আবার চেষ্টা করুন।");
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <PortalLayout pathname="/admin/rooms" role="admin">
      <PageTitle
        eyebrow="হল প্রশাসন"
        title="নতুন কক্ষ"
        description="কক্ষের অবস্থান, আসন এবং প্রাপ্যতার প্রাথমিক তথ্য দিন।"
        action={
          <Button href="/admin/rooms" variant="outline">
            <Icon name="chevron" size={16} /> কক্ষের তালিকা
          </Button>
        }
      />

      <Card className="form-card">
        {serverError && <Notice>{serverError}</Notice>}
        {successMessage && <Notice tone="success">{successMessage}</Notice>}

        <div className="form-panel-heading">
          <h2>কক্ষের প্রয়োজনীয় তথ্য</h2>
          <p>* চিহ্নিত ঘরগুলো পূরণ করা আবশ্যক।</p>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <label className="field">
              <span>কক্ষ নম্বর *</span>
              <input
                className="input"
                name="roomNumber"
                value={values.roomNumber}
                onChange={updateValue}
                placeholder="যেমন: ২০৪"
                aria-invalid={Boolean(errors.roomNumber)}
                aria-describedby={errors.roomNumber ? "roomNumber-error" : undefined}
              />
              {errors.roomNumber && (
                <small className="field-error" id="roomNumber-error">
                  {errors.roomNumber}
                </small>
              )}
            </label>

            <label className="field">
              <span>হল / বিল্ডিং *</span>
              <input
                className="input"
                name="block"
                value={values.block}
                onChange={updateValue}
                placeholder="যেমন: শহীদ মিনার হল"
                aria-invalid={Boolean(errors.block)}
                aria-describedby={errors.block ? "block-error" : undefined}
              />
              {errors.block && (
                <small className="field-error" id="block-error">
                  {errors.block}
                </small>
              )}
            </label>

            <label className="field">
              <span>তলা</span>
              <input
                className="input"
                name="floor"
                type="number"
                min="0"
                value={values.floor}
                onChange={updateValue}
                placeholder="যেমন: ২"
                aria-invalid={Boolean(errors.floor)}
                aria-describedby={errors.floor ? "floor-error" : undefined}
              />
              {errors.floor && (
                <small className="field-error" id="floor-error">
                  {errors.floor}
                </small>
              )}
            </label>

            <label className="field">
              <span>ধারণক্ষমতা *</span>
              <input
                className="input"
                name="capacity"
                type="number"
                min="1"
                max="12"
                value={values.capacity}
                onChange={updateValue}
                aria-invalid={Boolean(errors.capacity)}
                aria-describedby={errors.capacity ? "capacity-error" : undefined}
              />
              {errors.capacity && (
                <small className="field-error" id="capacity-error">
                  {errors.capacity}
                </small>
              )}
            </label>

            <label className="field">
              <span>প্রতি আসনের মাসিক ভাড়া (টাকা) *</span>
              <input
                className="input"
                name="rentPerSeat"
                type="number"
                min="1"
                step="1"
                value={values.rentPerSeat}
                onChange={updateValue}
                placeholder="যেমন: ৪৫০০"
                aria-invalid={Boolean(errors.rentPerSeat)}
                aria-describedby={
                  errors.rentPerSeat ? "rentPerSeat-error" : undefined
                }
              />
              {errors.rentPerSeat && (
                <small className="field-error" id="rentPerSeat-error">
                  {errors.rentPerSeat}
                </small>
              )}
            </label>

            <SelectField
              label="কক্ষের ধরন"
              name="roomType"
              value={values.roomType}
              onChange={updateValue}
            >
              <option value="শেয়ার্ড">শেয়ার্ড</option>
              <option value="সিঙ্গেল">সিঙ্গেল</option>
              <option value="ডর্মিটরি">ডর্মিটরি</option>
            </SelectField>

            <SelectField
              label="প্রাথমিক অবস্থা"
              name="status"
              value={values.status}
              onChange={updateValue}
            >
              <option value="Available">খালি</option>
              <option value="Occupied">পূর্ণ</option>
              <option value="Maintenance">রক্ষণাবেক্ষণে</option>
            </SelectField>
          </div>

          <div className="form-footer">
           
            <div>
              <Button
                type="submit"
                disabled={submitting}
              >
                {submitting ? "যোগ করা হচ্ছে..." : "কক্ষ যোগ করুন"}
                {!submitting && <Icon name="plus" size={16} />}
              </Button>
            </div>
          </div>
        </form>
      </Card>
    </PortalLayout>
  );
}
