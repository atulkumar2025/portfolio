# Atul Kumar — Portfolio

A personal portfolio site built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

Live sections: Home · About · Skills · Projects · Experience · Services · Contact

---

## 1. Run it locally

You'll need [Node.js](https://nodejs.org) 18.18 or newer installed.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The site hot-reloads as you edit.

---

## 2. Before you deploy — a couple of things to finish

### a) Connect the contact form (optional but recommended)
Right now, if a visitor submits the contact form, it opens their email client with your email pre-filled (no setup needed, works immediately). If you'd rather have submissions land straight in your inbox without the visitor needing an email client:

1. Create a free account at [formspree.io](https://formspree.io)
2. Create a new form, copy its endpoint (looks like `https://formspree.io/f/xxxxabcd`)
3. Copy `.env.local.example` to `.env.local` and paste your endpoint in:
   ```
   NEXT_PUBLIC_FORMSPREE_ENDPOINT=https://formspree.io/f/xxxxabcd
   ```
4. When you deploy to Vercel, add the same variable under **Project Settings → Environment Variables**.

### b) Swap in real project links
In `data/content.ts`, each project's `href` currently points to your GitHub profile as a placeholder. Update each one to the specific repo (or live demo) link once you've pushed those projects individually:
```ts
href: "https://github.com/atulkumar2025/smartats",
```

### c) Add certification/credential links (optional)
Each entry in the `certifications` array in `data/content.ts` supports an optional `href`. Add the verification URL for any credential you'd like to be clickable:
```ts
{
  title: "Generative AI Fundamentals",
  issuer: "Google Cloud Skills Boost",
  href: "https://www.credly.com/badges/your-badge-id",
},
```
Entries without an `href` still display fine as plain cards.

---

## 3. Editing content

Everything text-based — your bio, skills, projects, experience, education, services, social links — lives in one file:

```
data/content.ts
```

You won't need to touch any component files to update your info. Just edit the values in that file and save.

---

## 4. Push to GitHub

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/atulkumar2025/portfolio.git
git push -u origin main
```
(Create the empty `portfolio` repo on GitHub first via "New repository" — don't initialize it with a README so there's no merge conflict.)

---

## 5. Deploy to Vercel

1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub
2. Import the repo you just pushed
3. Framework preset: **Next.js** (auto-detected, no changes needed)
4. If you set up Formspree, add `NEXT_PUBLIC_FORMSPREE_ENDPOINT` under Environment Variables
5. Click **Deploy**

Your site will be live at `your-repo-name.vercel.app` within about a minute. You can also attach a custom domain later from the project's **Settings → Domains** tab.

---

## Tech stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** for styling
- **Framer Motion** for scroll and load animations
- **lucide-react** for icons
- Fonts: **Fraunces** (display), **IBM Plex Sans** (body), **IBM Plex Mono** (labels/tags), loaded via `next/font/google`

## Project structure

```
app/
  layout.tsx      → fonts, metadata, root HTML shell
  page.tsx        → assembles all sections in order
  globals.css     → theme tokens, base styles
components/
  Navbar.tsx, Hero.tsx, About.tsx, Skills.tsx,
  Projects.tsx, Experience.tsx, Services.tsx,
  Contact.tsx, Footer.tsx
  TerminalCard.tsx, NodeGraph.tsx, SocialLinks.tsx  → supporting pieces
data/
  content.ts      → all real content in one place
```
