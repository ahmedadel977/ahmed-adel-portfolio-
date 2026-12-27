# Ahmed Adel Alqenawy — Developer Portfolio

A responsive, interactive portfolio for Ahmed Adel Alqenawy, a Computer Science student focused on .NET backend development. Portfolio content comes from the supplied CV and certificates.

## Stack

- React and TypeScript, built with Vite
- Framer Motion for restrained motion and transitions
- Lucide React for interface icons
- Handwritten CSS design system and responsive layouts

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`, then preview it with `npm run preview`.

## Deploy

Import the repository into Vercel. Vercel detects Vite automatically. Use `npm run build` as the build command and `dist` as the output directory. The site uses hash links for its section navigation and needs no server-side route rewrites.

## Portfolio content

Content is kept in `src/data/portfolio.ts`:

- `profile` contains identity, CV, and social/contact links.
- `projects` contains the CV-supported MechanicShop and Jogo details.
- `skillGroups` contains the technologies and fundamentals listed in the CV.
- `activities` contains the hackathon role and CIS Team leadership activities.
- `certificates` points to the supplied course and award files under `public/assets/certificates/`.

To add a project, add an object to `projects` with a unique `id`, title, description, verified details, technologies, and working links. The project cards and detail dialogs render from this list. Add certificate files under `public/assets/certificates/` and reference their public path from `certificates`.

The supplied CV is available from the Resume and Download CV actions at `public/documents/Ahmed_Adel_Alqenawy_CV.pdf`. The supplied portrait and award images are stored under `public/assets/`.
