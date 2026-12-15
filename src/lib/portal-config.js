export const navItems = {
  admin: [
    { label: "সারসংক্ষেপ", href: "/admin", icon: "grid" },
    { label: "কোর্স", href: "/admin/courses", icon: "book" },
    { label: "শিক্ষার্থী", href: "/admin/all-students", icon: "people" },
    { label: "কক্ষ", href: "/admin/rooms", icon: "bed" },
    { label: "আবেদন", href: "/admin/registrations", icon: "clipboard" },
    { label: "অভিযোগ", href: "/admin/complaints", icon: "message" },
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

export const sectionConfig = {
  courses: {
    title: "কোর্সসমূহ",
    description: "লাইভ কোর্স API সংযুক্ত হলে তালিকা এবং ব্যবস্থাপনা এখানে দেখা যাবে।",
    singular: "কোর্স",
  },
  students: {
    title: "শিক্ষার্থীরা",
    description: "নিবন্ধিত শিক্ষার্থীদের লাইভ তালিকা ও বিস্তারিত তথ্য।",
    singular: "শিক্ষার্থী",
  },
  rooms: {
    title: "কক্ষসমূহ",
    description: "কক্ষ, ধারণক্ষমতা ও মাসিক আসনভাড়া দেখুন।",
    singular: "কক্ষ",
  },
  registrations: {
    title: "আবাসন আবেদন",
    description: "লাইভ আবেদন API সংযুক্ত হলে আবেদনের তালিকা ও সিদ্ধান্ত এখানে থাকবে।",
    singular: "আবেদন",
  },
  complaints: {
    title: "অভিযোগ ও সেবার অনুরোধ",
    description: "লাইভ অভিযোগ API সংযুক্ত হলে তালিকা ও অবস্থার তথ্য দেখা যাবে।",
    singular: "অভিযোগ",
  },
  feedback: {
    title: "শিক্ষার্থীদের মতামত",
    description: "লাইভ মতামত API সংযুক্ত হলে তালিকা এবং রেটিং দেখা যাবে।",
    singular: "মতামত",
  },
};
