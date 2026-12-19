# Deepak Pai — Personal Portfolio Website

A modern, minimalist developer portfolio built with **Next.js (App Router)**, **React**, **JavaScript**, **CSS Modules**, and **Lucide React**.

Designed with an editorial, developer-focused aesthetic featuring a sophisticated dark theme by default, crisp light mode switching, subtle scroll reveals, responsive layouts across desktop/tablet/mobile, and a single centralized configuration file for easy updates.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Library:** React 19
- **Language:** JavaScript (ES6+)
- **Styling:** Global CSS Design Tokens + CSS Modules
- **Icons:** Lucide React
- **Fonts:** Space Grotesk, Inter, and JetBrains Mono (via `next/font/google`)

## Project Structure

```text
src/
  app/
    layout.js           # Root layout, fonts, SEO metadata, theme initializer
    page.js             # Single-page portfolio composition
    globals.css         # Design tokens (dark/light themes), typography, shared utilities
    icon.svg            # Custom DP monogram favicon
  components/
    Navbar.js           # Sticky header, active section tracking, mobile drawer
    ThemeToggle.js      # Persistent dark/light theme switcher
    Hero.js             # Asymmetric hero with interactive code/terminal workbench
    About.js            # Bio, education card, interests grid
    Skills.js           # Categorized skills matrix (no fake percentages)
    Projects.js         # Filterable alternating showcase cards
    ProjectPreview.js   # Custom interactive UI preview mockups per project
    Experience.js       # Vertical timeline with editable future slots
    Achievements.js     # Editable placeholder ledger for certificates & awards
    Contact.js          # Direct channels (copy email) + validated contact form
    Footer.js           # Minimal footer + dynamic year + back-to-top button
    Reveal.js           # Lightweight IntersectionObserver scroll reveal wrapper
  data/
    portfolio.js        # Centralized configuration for all personal data
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production

```bash
npm run build
npm start
```

## Customizing Your Content

All personal information, links, skills, projects, experience entries, and achievement slots live in one file:

- **`src/data/portfolio.js`**

Update these placeholder fields when ready:

1. **Social links & email:** `siteConfig.social.github`, `githubHandle`, `linkedin`, `linkedinHandle`, `email`, and set `emailIsPlaceholder: false`.
2. **Project URLs:** Set `githubUrl` and `liveUrl` for each item in `projects`.
3. **Add more projects:** Append new objects to the `projects` array. Category filters update automatically.
4. **Experience & Achievements:** Replace the placeholder slots in `experiences` and `achievements` as you complete internships, hackathons, and certifications.

## Connecting the Contact Form

This project intentionally does **not** include a fake backend. Client-side validation runs out of the box.

To deliver real form submissions, connect an external service (such as [Formspree](https://formspree.io), [Web3Forms](https://web3forms.com), or a Next.js Route Handler with [Resend](https://resend.com)):

1. Create a `.env.local` file in the project root:

   ```env
   NEXT_PUBLIC_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
   ```

2. Restart the dev server (or add the same variable in Vercel Project Settings → Environment Variables).

## Deployment

### GitHub

```bash
git init
git add .
git commit -m "Initial portfolio release"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

### Vercel

1. Push the repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new).
3. Vercel automatically detects Next.js (`npm run build`).
4. Optional: add `NEXT_PUBLIC_CONTACT_ENDPOINT` under **Environment Variables**.
5. Click **Deploy**.
