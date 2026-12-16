# Java Full Stack Developer Portfolio

A responsive React + Vite portfolio starter designed for a Java Full Stack Developer.

## 1. Run locally

Install Node.js (LTS), then run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## 2. Personalize before publishing

Open `src/App.jsx` and update the `profile`, `skills`, `experience`, and `projects` data:
- Replace `Your Name`, email, LinkedIn and GitHub URLs.
- Replace placeholder company, dates, responsibilities and education with accurate resume details.
- Replace sample projects with projects you have actually built.
- Update project repository links and add a live demo URL where available.
- Update the page title and description in `index.html`.

Add your actual resume PDF to `public/` and name it exactly `resume.pdf`. The Download Resume button links to `/resume.pdf`.

## 3. Build for production

```bash
npm run build
```

Vite creates the production website in `dist/`.

## 4. Deploy to Netlify for free

1. Push this project to a GitHub repository.
2. Sign in at https://app.netlify.com/ using GitHub.
3. Choose **Add new project** → **Import an existing project**.
4. Select this repository.
5. Use these settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Branch: `main`
6. Click **Deploy**.

Netlify can automatically redeploy whenever you push changes to the connected GitHub branch.

## Notes

- The content in this starter is sample content, not verified employment history or project claims. Replace it before sharing with recruiters.
- This template does not include a backend or contact form service. The email link opens the visitor's email application.
- The Google Fonts import requires an internet connection; system fallback fonts will be used otherwise.
