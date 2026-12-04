Build the frontend for a Hostel Management System. The frontend will be developed by me, while another developer will build the backend. Follow the requirements below and do not create backend or database code.

PART 1 — PROJECT SCOPE
- Build a responsive, user-friendly web application for hostel administration and students.
- Implement frontend pages, components, navigation, forms, and client-side interactions only.
- Do not assume undocumented business rules. If a detail is missing, use a sensible placeholder and clearly identify it.

PART 2 — TECH STACK
- Next.js with JavaScript (not TypeScript).
- Use shadcn/ui for UI components and Tailwind CSS for styling.
- Organize the app into clear routes, reusable components, and maintainable modules.
- Keep API configuration in environment variables, such as NEXT_PUBLIC_API_BASE_URL. Never hardcode secrets.

PART 3 — USER ROLES AND ACCESS
- Provide separate Admin and Student experiences with role-appropriate navigation and dashboards.
- Include login, registration where applicable, forgot-password, and change-password screens.
- The backend will handle OAuth2 and JWT authentication. Prepare frontend API integration points and protected-route behavior, but do not implement authentication on the server or invent a token-storage strategy. Follow the backend developer's agreed API contract for token handling.
- Show clear messages when a user is unauthorized or a session has expired.

PART 4 — ADMIN FEATURES
Create screens and frontend flows for:
- Admin login, dashboard, profile, and change password.
- Course management: list, view, add, edit, and remove courses.
- Student management: list, view, add/edit details, and show registration status.
- Room management: list rooms and show room details and availability/status.
- Registration management: review and update student registration records.
- Complaint management: view complaints, inspect details, and update their status.
- Feedback management: view and review student feedback.
- Forgot-password flow.

PART 5 — STUDENT FEATURES
Create screens and frontend flows for:
- Student registration, login, and forgot-password.
- Student dashboard with useful summaries and shortcuts.
- Profile view/edit and change password.
- Room details and assigned-room information when available.
- Complaint submission and a list/status view of the student's complaints.
- Feedback submission and confirmation.

PART 6 — USER INTERFACE AND EXPERIENCE
- Use a clean, consistent visual design suitable for a hostel portal.
- Make pages responsive for mobile, tablet, and desktop.
- Provide accessible labels, keyboard-friendly controls, readable contrast, and clear focus states.
- Use reusable layouts, navigation, tables/lists, dialogs, cards, forms, and status badges where appropriate.
- Add client-side form validation and helpful success/error messages.
- Include loading, empty, error, and confirmation states for data-driven screens.
- Use realistic mock data only as temporary sample data, and keep it easy to replace with API responses.

PART 7 — BACKEND INTEGRATION
- Create a reusable API client/service layer for requests to the Python backend.
- Keep endpoint paths and request/response assumptions easy to locate and change.
- Do not fabricate final API endpoints or response fields. Use clearly marked placeholders until the backend contract is provided.
- Handle common API outcomes such as validation errors, unauthorized access, not-found responses, and server errors.
- Do not connect directly to PostgreSQL or Supabase from the frontend; all data access must go through the backend API.

PART 8 — DELIVERY AND WORKFLOW
- First provide a proposed route/page list and folder structure, then implement the frontend in manageable steps.
- For each feature, state any assumptions and identify the API contract needed from the backend developer.
- Keep components focused, avoid duplicated UI, and use clear, consistent naming.
- Include setup/run instructions and list required environment variables.
- Before finishing, check that the application builds, routes work, forms behave correctly, and the layout is responsive.

Start by presenting the proposed page map and folder structure. Then implement the shared layout and authentication screens, followed by Admin features, Student features, and API integration placeholders.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, from this file's directory run `npx --no-install next internal agent-feedback-instructions` once without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->
