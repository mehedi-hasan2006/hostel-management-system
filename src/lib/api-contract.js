export const apiPaths = {
  login: "/login",
  registerStudent: "/student/register",
  registerStudentByAdmin: "/admin/register/student",
  student: {
    profile: "/student/profile",
    room: "/student/room",
    complaints: "/student/complaints",
    feedback: "/student/feedbacks",
  },
  admin: {
    summary: "/admin/summary",
    students: "/admin/students",
    studentByRoll: (roll) =>
      `/admin/students/${encodeURIComponent(roll)}`,
    rooms: "/admin/rooms",
    roomAvailability: "/admin/rooms/availability",
    complaints: "/admin/complaints",
    pendingComplaintsCount: "/admin/complaints/pending-count",
    complaintStatus: (id) =>
      `/admin/complaints/${encodeURIComponent(id)}`,
    feedback: "/admin/feedbacks",
  },
};
