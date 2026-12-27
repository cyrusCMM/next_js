# GOMYCODE Next.js Portfolio Checkpoint

A beginner-friendly portfolio built with **Next.js App Router**, **TypeScript**, **CSS Modules**, and the Next.js **Image** component.

## Pages
- `/` — Home
- `/about` — About and skills
- `/projects` — Reusable project cards
- `/contact` — Contact links

## Start locally
1. Open this folder in VS Code.
2. Run `npm install`.
3. Run `npm run dev`.
4. Visit http://localhost:3000.

## Production build
Run `npm run build`, then `npm start`.

## Next.js concepts demonstrated
- `app/page.tsx` and subfolders use Next.js file-based App Router.
- `app/layout.tsx` supplies a shared header and footer, and sets page metadata.
- `app/globals.css` contains global styling; `app/page.module.css` and `app/subpage.module.css` use CSS Modules.
- `next/image` optimizes images loaded from `public/images`.
- Pages are **Server Components by default**, so Next.js can render them server-side without `"use client"`.
- `ProjectCard.tsx` demonstrates reusable components and typed props.

## Personalize before publishing
- Replace `public/images/profile.svg` with your profile image and update its path in `app/page.tsx`.
- Replace the placeholder email in `app/contact/page.tsx`.
- Update About text and sample project descriptions to reflect completed work.

## GitHub
```
git init
git add .
git commit -m "GOMYCODE Next.js Portfolio Checkpoint"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

## Deploy (Vercel)
Push the repository to GitHub. In Vercel, choose Add New > Project, import the GitHub repository, keep the Next.js framework defaults, and deploy. This project does not require environment variables.

Note: This project contains illustrative portfolio examples, not validated econometric model results. Node/npm installation is required to run the app locally.
