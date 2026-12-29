# Talha Khaja Hussain — Portfolio

A responsive light-theme developer portfolio built with React, Vite, Tailwind CSS, Lucide icons and Framer Motion.

## Requirements
- Node.js 18+
- npm

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Customize before publishing
1. Edit `src/data.js`:
   - Replace `your.email@example.com` with your professional email.
   - Replace the LinkedIn URL with your actual profile.
   - Add a real PDF resume at `public/resume.pdf`.
   - Verify every GitHub repository URL and add live demo URLs only where available.
   - Confirm project features, stack and descriptions match the current state of each project.
2. Review the Oracle DBA experience description and add accurate employment dates and responsibilities.
3. If you do not want to show an "Open to opportunities" status, remove that badge from `src/App.jsx`.
4. Run `npm run build` before deployment.

## Deploy to Vercel
- Push this folder to a Git repository.
- Import the repository into Vercel.
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- No environment variables are required for this static portfolio.

## Project structure
```text
talha-portfolio/
├── public/
│   └── resume.pdf          # Add your own resume
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   └── SectionHeading.jsx
│   ├── App.jsx
│   ├── data.js
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

## Notes
The contact CTA uses a `mailto:` link, so it opens the visitor's email application. It does not submit to a backend. Add a form provider or your own API if you need an in-page contact form.
