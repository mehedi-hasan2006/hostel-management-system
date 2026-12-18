# নিবাস — হোস্টেল ব্যবস্থাপনা

শিক্ষার্থী ও হল প্রশাসনের জন্য বাংলা-ভিত্তিক responsive Next.js frontend। এখানে কোনো backend বা database নেই; সব লাইভ তথ্য Python FastAPI service থেকে আসে।

## চালু করুন

```powershell
npm.cmd install
Copy-Item .env.example .env.local
```

`.env.local`-এ backend-এর base URL দিন:

```env
NEXT_PUBLIC_API_BASE_URL=https://your-fastapi-server.example
```

তারপর:

```powershell
npm.cmd run dev
```

ব্রাউজারে [http://localhost:3000](http://localhost:3000) খুলুন। যাচাইয়ের জন্য `npm.cmd run lint` এবং `npm.cmd run build` চালান। Browser-এর API request Next.js rewrite দিয়ে `/api/backend`-এ যায়; তাই browser-এ আলাদা CORS setup লাগে না।

## পেজ ম্যাপ

| অভিজ্ঞতা | Route |
| --- | --- |
| Public | `/`, `/login` (Admin/Student role selector), `/auth/register`, `/auth/forgot-password` |
| Admin | `/admin/forgot-password`, `/admin`, `/admin/profile`, `/admin/change-password` |
| Admin management | `/admin/all-students`, `/admin/students/new`, `/admin/students/[roll]`, `/admin/students/[roll]/edit`, `/admin/rooms`, `/admin/rooms/new`, `/admin/rooms/[room]`, `/admin/rooms/[room]/edit`, `/admin/courses`, `/admin/courses/new`, `/admin/courses/[id]`, `/admin/courses/[id]/edit`, `/admin/registrations`, `/admin/complaints`, `/admin/feedback` |
| Student | `/student`, `/student/profile`, `/student/change-password`, `/student/room` |
| Student requests | `/student/complaints`, `/student/complaints/new`, `/student/feedback`, `/student/feedback/new`, `/student/feedback/confirmation` |
| Access states | `/unauthorized`, `/session-expired` |

Course CRUD, registration decision, password reset/change, Admin profile, student update এবং room update-এর জন্য OpenAPI-তে endpoint নেই। সংশ্লিষ্ট UI তাই contract-needed state দেখায় এবং কোনো unsupported request পাঠায় না।

## Beginner-friendly source map

- `src/app/`: URL অনুযায়ী page files; `admin/layout.js` ও `student/layout.js` client-side session gate ব্যবহার করে।
- `src/components/portal/hostel-app.js`: feature page dispatcher, form actions, live list/detail UI।
- `src/components/portal/public-pages.js`: public landing, login, student registration এবং password-related forms।
- `src/components/portal/dashboard-pages.js`: আলাদা Admin ও Student dashboard।
- `src/components/portal/portal-layout.js`: responsive navigation, shared portal frame ও sign-out action।
- `src/components/portal/role-guard.js`: login gate; আসল permission অবশ্যই backend-এ যাচাই করতে হবে।
- `src/components/ui.jsx`: পুনর্ব্যবহারযোগ্য button, card, badge এবং form control।
- `src/lib/api.js`: shared fetch client, bearer header, FastAPI error handling।
- `src/lib/api-contract.js`: OpenAPI-তে থাকা endpoint path-গুলো; backend path বদলালে এখানে আপডেট করুন।
- `src/lib/portal-config.js`: sidebar ও feature labels।
- `src/app/globals.css`, `src/app/bangladesh-theme.css`: layout ও theme styles।

## FastAPI contract-এ সংযুক্ত

API reference: [FastAPI OpenAPI JSON](https://hostel-management-system-f6yx.onrender.com/openapi.json).

| কাজ | Endpoint |
| --- | --- |
| শিক্ষার্থী নিবন্ধন | `POST /student/register` |
| Login | `POST /login` — OAuth2 form fields |
| Admin শিক্ষার্থী তৈরি | `POST /admin/register/student` — JSON fields: `name`, `roll`, `department`, `email`, `password` |
| Admin শিক্ষার্থী তালিকা/বিস্তারিত | `GET /admin/students`, `GET /admin/students/{roll}` |
| Admin কক্ষ তৈরি/তালিকা/availability | `POST/GET /admin/rooms`, `GET /admin/rooms/availability` |
| Admin dashboard data, অভিযোগ ও মতামত | `GET /admin/students`, `GET /admin/rooms`, `GET /admin/complaints`, `PATCH /admin/complaints/{complaint_id}`, `GET /admin/feedbacks` |
| Student profile ও room | `GET/PUT /student/profile`, `GET /student/room` |
| Student complaint/feedback | `GET/POST /student/complaints`, `POST /student/feedbacks` |

Login-এ OpenAPI `username` ও `password`-এর URL-encoded body চায়। একক `/login` পেজে Admin/Student বেছে নিয়ে username অথবা email এবং password জমা দেওয়া যায়; role শুধু frontend-এর redirect নির্বাচন করে, প্রকৃত অনুমতি backend যাচাই করবে। Login response schema OpenAPI-তে সংজ্ঞায়িত নেই; frontend OAuth2 প্রচলিত `access_token` field আশা করে। Bearer token কেবল বর্তমান browser session-এর JavaScript memory-তে থাকে; refresh করলে আবার login লাগে। Backend-এর token lifetime, role claim ও persistence নির্দেশনা পেলে এই অংশ বদলাতে হবে। Frontend guard কোনো security boundary নয়; প্রতিটি protected endpoint-এ backend authorization বাধ্যতামূলক।

## Backend developer-এর কাছ থেকে প্রয়োজন

- Login success response (`access_token`, `token_type`) এবং email/username contract।
- Student/admin role claim, session expiry, refresh এবং logout contract।
- Password reset/change এবং Admin profile read/update endpoints।
- Course ও registration CRUD/list/status endpoints এবং অনুমোদিত status values।
- Student update/delete এবং Room detail/update/delete endpoints।
- Feedback list/detail/response schemas এবং Student-এর নিজের feedback list endpoint।
- `GET /admin/summary` ও `GET /admin/rooms/availability`-এর response schema; endpoint থাকলেও response schema না থাকায় dashboard-এ এখনো ব্যবহার করা হয়নি।
- সব response field, তালিকার pagination/filtering এবং validation error structure। OpenAPI-তে অনেক success response `{}` হিসেবে আছে; UI তাই list response-এর জন্য raw array অথবা `{ data: [...] }` সাময়িকভাবে সামলায়।
- Student registration status কোন response field থেকে আসবে।

এসব contract না থাকা feature-গুলো placeholder state দেখায়—নমুনা record দিয়ে সফল API action দেখায় না। API base URL ছাড়া request করলে client স্পষ্ট configuration error দেখায়।
