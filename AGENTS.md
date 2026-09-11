<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENT.md

Product Requirements and build instructions for an AI coding agent.
Read this file top to bottom before writing any code. Treat every section as a hard requirement unless it is labeled "recommended" or "optional".

---

## 1. Project Overview

Build a single-page personal portfolio website for an IT student, plus a protected admin area for managing content.

The public site is one scrollable page with anchor navigation. The admin area is a separate protected route where the owner logs in with Google and manages Projects, Achievements, the CV file, and profile/contact information. All content on the public page is dynamic and served from the database, so nothing is hardcoded.

**Primary goal:** a clean, fast, animated portfolio that the owner can update without touching code.

---

## 2. Goals and Non-Goals

**Goals**

- Single-page public portfolio with smooth-scroll navigation.
- Content managed entirely through an admin dashboard (no code edits to change content).
- Google login restricted to a single owner email.
- Image and file uploads handled through Cloudinary.
- Blue-based design system with one accent color, light and dark mode.
- Section reveal and micro-interaction animations with GSAP.

**Non-Goals**

- No multi-user or public registration. Only the owner logs in.
- No blog, comments, or CMS beyond the sections listed.
- No e-commerce or payment.
- No server-side email sending in v1 (contact is via links only).

---

## 3. Tech Stack

| Layer        | Choice                                           | Notes                                                 |
| ------------ | ------------------------------------------------ | ----------------------------------------------------- |
| Framework    | Next.js (App Router, TypeScript)                 | Server Components by default                          |
| UI           | shadcn/ui + Tailwind CSS                         | Component primitives + utility styling                |
| Animation    | GSAP + `@gsap/react` (`useGSAP`) + ScrollTrigger | Register plugins once, respect reduced motion         |
| Database     | Neon (PostgreSQL, serverless)                    | Pooled connection for app, direct for migrations      |
| ORM          | Prisma                                           | Schema in `prisma/schema.prisma`                      |
| Auth         | Auth.js (NextAuth v5) with Google provider       | JWT session strategy, single-email allowlist          |
| File storage | Cloudinary                                       | Images and PDF (CV). Store `secure_url` + `public_id` |
| Deployment   | Vercel                                           |                                                       |

Use the latest stable versions. Use the App Router, not the Pages Router. Use Server Actions for admin mutations and Route Handlers only where a Server Action does not fit.

---

## 4. Design System

The visual reference for the hero is a two-column layout: a large serif greeting and name on the left in near-black, the role written below in a bold sans-serif in the accent color, a short bio paragraph with a few words bolded, and a portrait photo on the right inside a rounded card with a soft neutral background. Match this structure.

**Color tokens** (define as CSS variables in `globals.css`, expose through Tailwind and shadcn theming). These are the starting values and must be easy to change in one place:

- Primary (blue): `#2563EB`
- Primary hover / dark blue: `#1D4ED8`
- Accent: `#F43F5E` (rose, complements the blue and echoes the reference)
- Background light: `#FFFFFF`, surface: `#F5F5F5`
- Foreground: `#0A0A0A`, muted foreground: `#525252`
- Dark mode background: `#0A0A0A`, surface: `#171717`, foreground: `#FAFAFA`

Provide a light and a dark variant for every token. The accent is used sparingly for the role text, links, active nav item, and key highlights, not for large fills.

**Typography**

- Display / headings: a serif font for the greeting and name (for example Playfair Display or Fraunces).
- Body and UI: a clean sans-serif (for example Inter or Geist).
- Load fonts through `next/font`.

**Theme**

- Light and dark mode with a toggle in the navbar. Use `next-themes`.
- Rounded corners (roughly `rounded-2xl` on cards and the hero photo container), generous whitespace, soft shadows.

**Layout**

- Max content width around 1200px, centered, with responsive horizontal padding.
- Mobile-first. Every section must work from 360px up to large desktop.

---

## 5. Page Structure (public, single page)

Order of sections on the one public page:

1. Navbar (sticky)
2. Hero
3. About Me
4. Projects
5. Achievements (includes CV download)
6. Footer

Navbar links scroll to the matching section using smooth-scroll anchors. The admin login is not shown in the main navigation.

### 5.1 Navbar

- Logo on the left (owner initials, styled, with an accent dot as in the reference).
- Links on the right: About, Projects, Achievements, Contact.
- Dark mode toggle.
- Sticky on scroll with a subtle background blur once the user scrolls past the hero.
- Active section highlighted using ScrollTrigger.
- Collapses to a mobile menu (shadcn `Sheet` or a simple animated drawer) below the `md` breakpoint.

### 5.2 Hero

Content:

- Full name.
- Role / title (bold, accent color).
- Short intro paragraph with a few bolded highlights.
- Portrait photo (from Profile, served through Cloudinary) inside a rounded card with a soft neutral background.
- Contact row: GitHub, Instagram, LinkedIn, Email, Phone. Render as icon buttons (lucide icons) that link out. Email uses `mailto:`, phone uses `tel:`.

Layout: two columns on desktop (text left, photo right), stacked on mobile with the photo below the text.

### 5.3 About Me

- Longer bio / personal information pulled from Profile.
- Optional list of skills or focus areas if present in the bio content.
- Keep it readable, single column, comfortable line length.

### 5.4 Projects

- Responsive grid of project cards (1 column mobile, 2 tablet, 3 desktop).
- Each card shows: image, title, short description, tech-stack tags, and links (live demo and repository) when present.
- Sort by `featured` first, then by `order`, then by `createdAt` descending.
- Hover micro-interaction (lift and subtle scale) on each card.
- Empty state handled gracefully if there are no projects yet.

### 5.5 Achievements

- Responsive grid or list of achievement cards.
- Each card shows: image or certificate thumbnail, title, issuer, date, short description, and category.
- A prominent **Download CV** button in this section that links to the current CV file stored in Profile. If no CV is uploaded, the button is hidden or disabled with a tooltip.
- Sort by `order`, then `date` descending.

### 5.6 Footer

- Contact block repeating the contact links (GitHub, Instagram, LinkedIn, Email, Phone).
- Copyright line with the owner name and current year.
- A small, low-emphasis link to the admin login (for example a subtle "Admin" text link).

---

## 6. Admin Area

Route group: `/admin` (protected). Unauthenticated users are redirected to the login page. A logged-in but non-allowlisted Google account is signed out and shown an "unauthorized" message.

### 6.1 Login

- Page at `/login` with a single "Continue with Google" button.
- On success, if the email matches `ADMIN_EMAIL`, redirect to `/admin`. Otherwise reject.

### 6.2 Dashboard

Provide CRUD and upload interfaces for:

- **Projects**: create, edit, delete. Fields: title, description, tech stack (tag input), image upload, demo URL, repo URL, featured toggle, display order.
- **Achievements**: create, edit, delete. Fields: title, issuer, date, description, image/certificate upload, category, display order.
- **CV**: upload or replace a single PDF. Replacing removes the old Cloudinary asset (delete by `public_id`) then stores the new one.
- **Profile / About**: edit name, role, bio, portrait photo, and all contact fields (email, phone, GitHub, Instagram, LinkedIn).

Requirements:

- All forms validated with Zod on the server (Server Actions).
- Show loading and success/error states.
- Image previews before and after upload.
- Confirm dialog before any delete.
- After a mutation, revalidate the affected public paths so the site updates immediately (`revalidatePath`).

---

## 7. Authentication (Auth.js + Google)

- Use Auth.js (NextAuth v5) with the Google provider only.
- Use the **JWT session strategy** (no database adapter needed for a single admin). This avoids extra auth tables.
- Enforce a **single-email allowlist**: in the `signIn` callback, allow the session only when `profile.email === process.env.ADMIN_EMAIL` and the email is verified. Reject every other account.
- Protect `/admin/**` and admin Server Actions with a server-side session check. Never rely on client-side checks alone.
- Put the middleware or per-request guard so that direct navigation to any admin URL is protected.

---

## 8. File Storage (Cloudinary)

- Uploads happen on the server inside Server Actions using the Cloudinary Node SDK, never exposing the API secret to the client.
- For each uploaded asset, store both `secure_url` and `public_id` in the database.
- Images (project, achievement, portrait): resource type `image`. Request reasonable transformations (auto format, auto quality) and use `next/image` with `remotePatterns` allowing the Cloudinary domain.
- CV: resource type `raw` (PDF). Store the URL so the Download CV button links directly to it.
- On replace or delete, remove the previous asset from Cloudinary by `public_id` to avoid orphaned files.

---

## 9. Database (Neon + Prisma)

Use two connection strings: a pooled `DATABASE_URL` for the running app and a `DIRECT_URL` for migrations.

Prisma schema (starting point, adjust types as needed):

```prisma
model Project {
  id          String   @id @default(cuid())
  title       String
  description String
  techStack   String[]
  imageUrl    String?
  imageId     String?  // Cloudinary public_id
  demoUrl     String?
  repoUrl     String?
  featured    Boolean  @default(false)
  order       Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Achievement {
  id          String   @id @default(cuid())
  title       String
  issuer      String
  date        DateTime
  description String?
  imageUrl    String?
  imageId     String?  // Cloudinary public_id
  category    String?
  order       Int      @default(0)
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

// Single-row profile (enforce one row in app logic)
model Profile {
  id           String   @id @default(cuid())
  name         String
  role         String
  bio          String
  photoUrl     String?
  photoId      String?  // Cloudinary public_id
  email        String?
  phone        String?
  githubUrl    String?
  instagramUrl String?
  linkedinUrl  String?
  cvUrl        String?
  cvId         String?  // Cloudinary public_id
  updatedAt    DateTime @updatedAt
}
```

Public pages read data in Server Components directly through Prisma. Provide a seed script that inserts one Profile row so the site renders before the owner fills anything in.

---

## 10. Data Flow and Routes

- Public data: fetched server-side in React Server Components, no client fetching required.
- Admin mutations: Server Actions in the admin route group, each guarded by a session + allowlist check, validated with Zod, then `revalidatePath` on the public page and the relevant admin page.
- Use Route Handlers only for cases a Server Action cannot cover.
- Never trust client input. Validate and authorize on the server for every write.

---

## 11. Suggested Folder Structure

```
app/
  (public)/
    page.tsx                // single page: assembles all sections
    layout.tsx
  (admin)/
    admin/
      layout.tsx            // guarded
      page.tsx              // dashboard
      projects/...
      achievements/...
      profile/...
      cv/...
  login/
    page.tsx
  api/
    auth/[...nextauth]/route.ts
components/
  sections/                 // Navbar, Hero, About, Projects, Achievements, Footer
  ui/                       // shadcn components
  admin/                    // admin forms and tables
  animations/               // GSAP wrappers
lib/
  prisma.ts
  cloudinary.ts
  auth.ts
  validations.ts            // Zod schemas
prisma/
  schema.prisma
  seed.ts
```

---

## 12. Environment Variables

Document these in `.env.example`:

```
DATABASE_URL=            # Neon pooled connection
DIRECT_URL=              # Neon direct connection (migrations)
AUTH_SECRET=             # generated secret
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
ADMIN_EMAIL=             # the only email allowed into admin
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
NEXT_PUBLIC_SITE_URL=
```

Never commit real secrets. Never expose `CLOUDINARY_API_SECRET` or `AUTH_GOOGLE_SECRET` to the client.

---

## 13. Animations (GSAP)

- Register `ScrollTrigger` once. Use `@gsap/react`'s `useGSAP` hook inside client components for animation logic.
- Hero: an entrance timeline on load (heading, role, paragraph, contacts, and photo animate in with a slight stagger).
- Sections: reveal on scroll (fade and rise) as each section enters the viewport.
- Cards: staggered reveal within Projects and Achievements grids, plus a hover lift.
- Navbar: active link tracking via ScrollTrigger.
- Respect `prefers-reduced-motion`: when set, disable non-essential motion and show content in its final state.
- Keep animations short and subtle. They should support the content, not delay it.

---

## 14. Responsiveness, Accessibility, SEO

- Fully responsive from 360px upward. Test the hero, grids, and mobile navbar.
- Semantic HTML, keyboard-navigable, focus-visible states, alt text on every image (use the title or a sensible fallback), sufficient color contrast in both themes.
- Metadata via the App Router Metadata API: title, description, Open Graph, and a favicon.
- Good Lighthouse scores are expected: optimize images through `next/image`, avoid layout shift, lazy-load below-the-fold media.

---

## 15. Coding Conventions

- TypeScript strict mode. No `any` unless justified.
- Server Components by default. Mark a component `"use client"` only when it needs state, effects, or GSAP.
- Validate all external input with Zod.
- Handle loading and error states in every async UI.
- Keep components small and composable. Reuse shadcn primitives.
- No secrets in client bundles. No unhandled promise rejections.

---

## 16. Acceptance Criteria

The build is complete when:

1. The public page renders Navbar, Hero, About, Projects, Achievements (with a working Download CV button), and Footer, all from database content.
2. Navbar links smooth-scroll to sections and highlight the active section.
3. Light and dark mode both work and persist.
4. Signing in with the allowlisted Google account reaches `/admin`; any other Google account is rejected.
5. The admin can create, edit, and delete Projects and Achievements, upload and replace the CV, and edit the Profile and contacts.
6. Uploaded images and the CV are stored on Cloudinary, and public URLs plus `public_id` are saved in the database.
7. Replacing or deleting an asset also removes the old file from Cloudinary.
8. Content changes in admin appear on the public page without a redeploy.
9. GSAP animations run on the hero and on section and card reveals, and are disabled when reduced motion is requested.
10. The site is responsive from mobile to desktop and passes basic accessibility checks.

---

## 17. Suggested Build Order

1. Scaffold Next.js + TypeScript + Tailwind + shadcn/ui. Set up theme tokens and fonts.
2. Set up Prisma against Neon. Add the schema, run the first migration, seed one Profile row.
3. Build the public page with static placeholder data, then wire it to Prisma.
4. Add Cloudinary helpers.
5. Add Auth.js Google login with the email allowlist and protect `/admin`.
6. Build the admin dashboard (Profile, Projects, Achievements, CV) with Server Actions, Zod, and `revalidatePath`.
7. Layer in GSAP animations last, with reduced-motion handling.
8. Polish responsiveness, accessibility, and metadata. Prepare for Vercel deploy.
