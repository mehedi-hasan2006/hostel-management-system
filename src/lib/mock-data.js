export const navItems = {
  admin: [
    { label: "সারসংক্ষেপ", href: "/admin", icon: "grid" },
    { label: "কোর্স", href: "/admin/courses", icon: "book" },
    { label: "শিক্ষার্থী", href: "/admin/students", icon: "people" },
    { label: "কক্ষ", href: "/admin/rooms", icon: "bed" },
    { label: "আবেদন", href: "/admin/registrations", icon: "clipboard" },
    { label: "অভিযোগ", href: "/admin/complaints", icon: "message", count: "৪" },
    { label: "মতামত", href: "/admin/feedback", icon: "star" },
  ],
  student: [
    { label: "আমার হোম", href: "/student", icon: "grid" },
    { label: "আমার প্রোফাইল", href: "/student/profile", icon: "people" },
    { label: "আমার কক্ষ", href: "/student/room", icon: "bed" },
    { label: "আমার অভিযোগ", href: "/student/complaints", icon: "message" },
    { label: "মতামত", href: "/student/feedback", icon: "star" },
  ],
};

export const records = {
  courses: [
    { id: "c-01", name: "কম্পিউটার বিজ্ঞান", code: "CSE-24", students: 48, duration: "৪ বছর", status: "Active" },
    { id: "c-02", name: "ব্যবসায় প্রশাসন", code: "BBA-22", students: 36, duration: "৪ বছর", status: "Active" },
    { id: "c-03", name: "স্থাপত্য", code: "ARC-19", students: 28, duration: "৫ বছর", status: "Active" },
    { id: "c-04", name: "পুরকৌশল", code: "CIV-21", students: 31, duration: "৪ বছর", status: "Review" },
  ],
  students: [
    { id: "s-01", name: "নুসরাত রহমান", email: "nusrat.rahman@university.edu.bd", course: "কম্পিউটার বিজ্ঞান", room: "২০৪", status: "Approved" },
    { id: "s-02", name: "সামির হোসেন", email: "samir.hossain@university.edu.bd", course: "ব্যবসায় প্রশাসন", room: "১০৮", status: "Pending" },
    { id: "s-03", name: "নাদিয়া করিম", email: "nadia.karim@university.edu.bd", course: "স্থাপত্য", room: "৩১২", status: "Approved" },
    { id: "s-04", name: "রাফি আহমেদ", email: "rafi.ahmed@university.edu.bd", course: "কম্পিউটার বিজ্ঞান", room: "—", status: "Pending" },
  ],
  rooms: [
    { id: "r-01", name: "কক্ষ ২০৪", block: "শহীদ মিনার হল", capacity: "২টি আসন", occupants: "২ / ২", status: "Occupied" },
    { id: "r-02", name: "কক্ষ ১০৮", block: "কাজী নজরুল হল", capacity: "২টি আসন", occupants: "১ / ২", status: "Available" },
    { id: "r-03", name: "কক্ষ ৩১২", block: "শহীদ মিনার হল", capacity: "৩টি আসন", occupants: "৩ / ৩", status: "Occupied" },
    { id: "r-04", name: "কক্ষ ১০৫", block: "বঙ্গমাতা হল", capacity: "২টি আসন", occupants: "০ / ২", status: "Available" },
  ],
  registrations: [
    { id: "g-01", name: "সামির হোসেন", course: "ব্যবসায় প্রশাসন", submitted: "১৬ মে, ২০২৬", status: "Pending" },
    { id: "g-02", name: "রাফি আহমেদ", course: "কম্পিউটার বিজ্ঞান", submitted: "১৫ মে, ২০২৬", status: "Pending" },
    { id: "g-03", name: "নুসরাত রহমান", course: "কম্পিউটার বিজ্ঞান", submitted: "১২ মে, ২০২৬", status: "Approved" },
    { id: "g-04", name: "নাদিয়া করিম", course: "স্থাপত্য", submitted: "০৯ মে, ২০২৬", status: "Approved" },
  ],
  complaints: [
    { id: "h-01", name: "নুসরাত রহমান", subject: "পড়ার কক্ষের আলো", category: "Facilities", submitted: "১৭ মে, ২০২৬", status: "In progress" },
    { id: "h-02", name: "সামির হোসেন", subject: "লন্ড্রি ব্যবহারের সময়", category: "Amenities", submitted: "১৬ মে, ২০২৬", status: "Open" },
    { id: "h-03", name: "নাদিয়া করিম", subject: "৩য় তলায় পানির চাপ", category: "Maintenance", submitted: "১৫ মে, ২০২৬", status: "Resolved" },
    { id: "h-04", name: "রাফি আহমেদ", subject: "ডাইনিং হলের খাবার", category: "Dining", submitted: "১৩ মে, ২০২৬", status: "Open" },
  ],
  feedback: [
    { id: "f-01", name: "নুসরাত রহমান", subject: "পড়াশোনার চমৎকার পরিবেশ", rating: "5 / 5", submitted: "১৬ মে, ২০২৬", status: "New" },
    { id: "f-02", name: "নাদিয়া করিম", subject: "নিরামিষ খাবারের বিকল্প", rating: "4 / 5", submitted: "১৪ মে, ২০২৬", status: "Reviewed" },
    { id: "f-03", name: "সামির হোসেন", subject: "নীরব সময় বেশ সহায়ক", rating: "5 / 5", submitted: "১২ মে, ২০২৬", status: "Reviewed" },
  ],
};

export const studentComplaints = records.complaints.filter(
  (record) => record.name === "নুসরাত রহমান",
);

export const sectionConfig = {
  courses: {
    title: "কোর্সসমূহ",
    description: "শিক্ষাক্রমের তথ্য দেখুন ও হালনাগাদ রাখুন।",
    singular: "কোর্স",
    columns: [["name", "কোর্স"], ["code", "কোর্স কোড"], ["students", "শিক্ষার্থী"], ["duration", "মেয়াদ"], ["status", "অবস্থা"]],
    fields: [["name", "কোর্সের নাম", "text"], ["code", "কোর্স কোড", "text"], ["duration", "মেয়াদ", "text"], ["description", "বিবরণ", "textarea"]],
  },
  students: {
    title: "শিক্ষার্থীরা",
    description: "শিক্ষার্থীর প্রোফাইল ও নিবন্ধনের বর্তমান অবস্থা।",
    singular: "শিক্ষার্থী",
    columns: [["name", "শিক্ষার্থী"], ["email", "ইমেইল"], ["course", "কোর্স"], ["room", "কক্ষ"], ["status", "নিবন্ধন"]],
    fields: [["name", "পূর্ণ নাম", "text"], ["email", "ইমেইল ঠিকানা", "email"], ["course", "কোর্স", "text"], ["room", "কক্ষ বরাদ্দ", "text"]],
  },
  rooms: {
    title: "কক্ষসমূহ",
    description: "কক্ষ বরাদ্দ, ধারণক্ষমতা ও খালি আসনের হালনাগাদ তথ্য।",
    singular: "কক্ষ",
    columns: [["name", "কক্ষ"], ["block", "হল"], ["capacity", "ধারণক্ষমতা"], ["occupants", "আবাসিক"], ["status", "প্রাপ্যতা"]],
    fields: [["name", "কক্ষ নম্বর", "text"], ["block", "হল", "text"], ["capacity", "ধারণক্ষমতা", "text"], ["occupants", "আবাসিক সংখ্যা", "text"]],
  },
  registrations: {
    title: "আবাসন আবেদন",
    description: "শিক্ষার্থীদের হলের আবেদন যাচাই ও সিদ্ধান্ত নিন।",
    singular: "আবেদন",
    columns: [["name", "শিক্ষার্থী"], ["course", "কোর্স"], ["submitted", "আবেদনের তারিখ"], ["status", "অবস্থা"]],
    fields: [["name", "শিক্ষার্থীর নাম", "text"], ["course", "কোর্স", "text"], ["status", "অবস্থা", "select"]],
  },
  complaints: {
    title: "অভিযোগ ও সেবার অনুরোধ",
    description: "শিক্ষার্থীদের অভিযোগ ও রক্ষণাবেক্ষণের অনুরোধ দেখুন।",
    singular: "অভিযোগ",
    columns: [["subject", "বিষয়"], ["name", "শিক্ষার্থী"], ["category", "ধরন"], ["submitted", "জমার তারিখ"], ["status", "অবস্থা"]],
    fields: [["subject", "বিষয়", "text"], ["category", "ধরন", "select"], ["description", "বিস্তারিত", "textarea"], ["status", "অবস্থা", "select"]],
  },
  feedback: {
    title: "শিক্ষার্থীদের মতামত",
    description: "হলজীবনের সেবা উন্নত করতে শিক্ষার্থীদের মতামত দেখুন।",
    singular: "মতামত",
    columns: [["subject", "বিষয়"], ["name", "শিক্ষার্থী"], ["rating", "রেটিং"], ["submitted", "জমার তারিখ"], ["status", "পর্যালোচনা"]],
    fields: [["subject", "মতামতের শিরোনাম", "text"], ["rating", "রেটিং", "select"], ["description", "বিস্তারিত", "textarea"]],
  },
};
