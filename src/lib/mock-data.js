export const navItems = {
  admin: [
    { label: "Overview", href: "/admin", icon: "grid" },
    { label: "Courses", href: "/admin/courses", icon: "book" },
    { label: "Students", href: "/admin/students", icon: "people" },
    { label: "Rooms", href: "/admin/rooms", icon: "bed" },
    { label: "Registrations", href: "/admin/registrations", icon: "clipboard" },
    { label: "Complaints", href: "/admin/complaints", icon: "message", count: "4" },
    { label: "Feedback", href: "/admin/feedback", icon: "star" },
  ],
  student: [
    { label: "My overview", href: "/student", icon: "grid" },
    { label: "My profile", href: "/student/profile", icon: "people" },
    { label: "My room", href: "/student/room", icon: "bed" },
    { label: "My complaints", href: "/student/complaints", icon: "message" },
    { label: "Feedback", href: "/student/feedback", icon: "star" },
  ],
};

export const records = {
  courses: [
    { id: "c-01", name: "Computer Science", code: "CSE-24", students: 48, duration: "4 years", status: "Active" },
    { id: "c-02", name: "Business Administration", code: "BBA-22", students: 36, duration: "4 years", status: "Active" },
    { id: "c-03", name: "Architecture", code: "ARC-19", students: 28, duration: "5 years", status: "Active" },
    { id: "c-04", name: "Civil Engineering", code: "CIV-21", students: 31, duration: "4 years", status: "Review" },
  ],
  students: [
    { id: "s-01", name: "Ariana Rahman", email: "ariana.rahman@campus.edu", course: "Computer Science", room: "A-204", status: "Approved" },
    { id: "s-02", name: "Samir Hossain", email: "samir.hossain@campus.edu", course: "Business Administration", room: "B-108", status: "Pending" },
    { id: "s-03", name: "Nadia Karim", email: "nadia.karim@campus.edu", course: "Architecture", room: "A-312", status: "Approved" },
    { id: "s-04", name: "Rafi Ahmed", email: "rafi.ahmed@campus.edu", course: "Computer Science", room: "—", status: "Pending" },
  ],
  rooms: [
    { id: "r-01", name: "Room A-204", block: "Maple House", capacity: "2 beds", occupants: "2 / 2", status: "Occupied" },
    { id: "r-02", name: "Room B-108", block: "Cedar House", capacity: "2 beds", occupants: "1 / 2", status: "Available" },
    { id: "r-03", name: "Room A-312", block: "Maple House", capacity: "3 beds", occupants: "3 / 3", status: "Occupied" },
    { id: "r-04", name: "Room C-105", block: "Willow House", capacity: "2 beds", occupants: "0 / 2", status: "Available" },
  ],
  registrations: [
    { id: "g-01", name: "Samir Hossain", course: "Business Administration", submitted: "May 16, 2025", status: "Pending" },
    { id: "g-02", name: "Rafi Ahmed", course: "Computer Science", submitted: "May 15, 2025", status: "Pending" },
    { id: "g-03", name: "Ariana Rahman", course: "Computer Science", submitted: "May 12, 2025", status: "Approved" },
    { id: "g-04", name: "Nadia Karim", course: "Architecture", submitted: "May 09, 2025", status: "Approved" },
  ],
  complaints: [
    { id: "h-01", name: "Ariana Rahman", subject: "Study room lighting", category: "Facilities", submitted: "May 17, 2025", status: "In progress" },
    { id: "h-02", name: "Samir Hossain", subject: "Laundry room access", category: "Amenities", submitted: "May 16, 2025", status: "Open" },
    { id: "h-03", name: "Nadia Karim", subject: "Water pressure on floor 3", category: "Maintenance", submitted: "May 15, 2025", status: "Resolved" },
    { id: "h-04", name: "Rafi Ahmed", subject: "Dining hall menu", category: "Dining", submitted: "May 13, 2025", status: "Open" },
  ],
  feedback: [
    { id: "f-01", name: "Ariana Rahman", subject: "A lovely place to study", rating: "5 / 5", submitted: "May 16, 2025", status: "New" },
    { id: "f-02", name: "Nadia Karim", subject: "More vegetarian options", rating: "4 / 5", submitted: "May 14, 2025", status: "Reviewed" },
    { id: "f-03", name: "Samir Hossain", subject: "Quiet hours are helpful", rating: "5 / 5", submitted: "May 12, 2025", status: "Reviewed" },
  ],
};

export const studentComplaints = records.complaints.filter(
  (record) => record.name === "Ariana Rahman",
);

export const sectionConfig = {
  courses: {
    title: "Courses",
    description: "Keep academic programs organized and up to date.",
    singular: "course",
    columns: [["name", "Course"], ["code", "Course code"], ["students", "Students"], ["duration", "Duration"], ["status", "Status"]],
    fields: [["name", "Course name", "text"], ["code", "Course code", "text"], ["duration", "Duration", "text"], ["description", "Description", "textarea"]],
  },
  students: {
    title: "Students",
    description: "Student profiles and their current registration status.",
    singular: "student",
    columns: [["name", "Student"], ["email", "Email address"], ["course", "Course"], ["room", "Room"], ["status", "Registration"]],
    fields: [["name", "Full name", "text"], ["email", "Email address", "email"], ["course", "Course", "text"], ["room", "Room assignment", "text"]],
  },
  rooms: {
    title: "Rooms",
    description: "A clear view of room assignments and availability.",
    singular: "room",
    columns: [["name", "Room"], ["block", "Residence"], ["capacity", "Capacity"], ["occupants", "Occupancy"], ["status", "Availability"]],
    fields: [["name", "Room number", "text"], ["block", "Residence", "text"], ["capacity", "Capacity", "text"], ["occupants", "Occupancy", "text"]],
  },
  registrations: {
    title: "Registrations",
    description: "Review student applications and registration status.",
    singular: "registration",
    columns: [["name", "Student"], ["course", "Course"], ["submitted", "Submitted"], ["status", "Status"]],
    fields: [["name", "Student name", "text"], ["course", "Course", "text"], ["status", "Status", "select"]],
  },
  complaints: {
    title: "Complaints",
    description: "Follow up on student requests and maintenance concerns.",
    singular: "complaint",
    columns: [["subject", "Request"], ["name", "Student"], ["category", "Category"], ["submitted", "Submitted"], ["status", "Status"]],
    fields: [["subject", "Subject", "text"], ["category", "Category", "select"], ["description", "Details", "textarea"], ["status", "Status", "select"]],
  },
  feedback: {
    title: "Feedback",
    description: "Student thoughts to help make hostel life better.",
    singular: "feedback",
    columns: [["subject", "Feedback"], ["name", "Student"], ["rating", "Rating"], ["submitted", "Submitted"], ["status", "Review"]],
    fields: [["subject", "Feedback title", "text"], ["rating", "Rating", "select"], ["description", "Details", "textarea"]],
  },
};
