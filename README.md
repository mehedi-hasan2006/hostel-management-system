# নিবাস — হোস্টেল ব্যবস্থাপনা

বাংলাদেশের হোস্টেল প্রশাসক ও শিক্ষার্থীদের জন্য responsive Next.js frontend preview। বাংলা interface, Noto Sans Bengali web font, এবং বাংলাদেশভিত্তিক নমুনা তথ্য ব্যবহার করা হয়েছে। ফর্মগুলো client-side preview; এগুলো অ্যাকাউন্ট তৈরি, তথ্য সংরক্ষণ বা API request করে না।

## Run locally

```powershell
npm.cmd install
Copy-Item .env.example .env.local
npm.cmd run dev
```

Open [http://localhost:3000](http://localhost:3000). Set `NEXT_PUBLIC_API_BASE_URL` in `.env.local` once the Python backend is available. The API base URL is intentionally blank until the backend developer provides the contract.

## Routes

| Area | Pages |
| --- | --- |
| Public | `/`, `/auth/register`, `/auth/forgot-password`, `/admin/login`, `/student/login` |
| Admin | `/admin`, `/admin/login`, `/admin/forgot-password`, `/admin/profile`, `/admin/change-password`, `/admin/courses`, `/admin/students`, `/admin/rooms`, `/admin/registrations`, `/admin/complaints`, `/admin/feedback` |
| Student | `/student`, `/student/profile`, `/student/change-password`, `/student/room`, `/student/complaints`, `/student/feedback` |
| Record flows | Admin list, `/new`, `/[id]`, and `/[id]/edit` pages for courses/students/rooms; detail and status-preview pages for registrations/complaints/feedback; student complaint and feedback submission flows |
| Access states | `/unauthorized`, `/session-expired` |

## Frontend structure

- `src/app/`: App Router file-system routes, root layout, and global styles. Public/auth routes are explicit; `/admin/[...segments]` and `/student/[...segments]` handle role-specific nested feature and record flows.
- `src/app/bangladesh-theme.css`: Bangladesh-focused color, typography, responsive layout, and component theme.
- `src/app/layout.js`: Bengali locale metadata and self-hosted Noto Sans Bengali font setup.
- `src/components/portal/hostel-page.js`: Shared route-page wrapper and loading boundary.
- `src/components/portal/hostel-app.js`: Interactive portal shell, navigation, and route-to-feature composition.
- `src/components/portal/public-pages.js`: Public landing page and reusable login/registration/reset form screen.
- `src/components/portal/dashboard-pages.js`: Separate Admin and Student dashboard components.
- `src/components/portal/portal-layout.js`: Responsive role-specific sidebar and shared portal shell.
- `src/components/portal/shared.js`: Shared portal branding, titles, notices, links, and status presentation.
- `src/components/ui.jsx`: Reusable accessible controls styled in the shadcn/ui pattern.
- `src/lib/mock-data.js`: Temporary UI sample records and navigation.
- `src/lib/api.js`: Backend API client and common HTTP error handling.
- `src/lib/access.js`: Contract-agnostic route access-state resolver.

## Backend integration assumptions

No endpoint paths, request/response fields, OAuth flow, or JWT storage mechanism have been assumed. Share the backend contract before wiring forms or sample records to live data. Replace the sample data in `src/lib/mock-data.js` with API responses and call `api.request(path, options)` with paths from that contract. `createApiClient({ getAuthHeaders })` accepts an auth-header provider so token handling can follow the agreed client contract without this frontend selecting a storage strategy.

The backend should define:

- OAuth2 sign-in, sign-out, session/refresh behavior, and token/header handling.
- Registration, password reset/change, and profile request/response schemas.
- Admin/student role claims and authorization failures.
- Course, student, room, registration, complaint, and feedback endpoint paths, schemas, pagination/filtering, and allowed status transitions.
- Validation-error response format and session-expired behavior.

Until that contract is supplied, all records and form outcomes are preview-only. `/unauthorized` and `/session-expired` are prepared access-state screens; secure route enforcement must use the backend-verified session contract. `resolveRouteAccess` accepts integration-time booleans rather than assuming a session payload shape.
