# Agriportance DevOps Prep

Web app to prepare for the **Cloud & DevOps Backend Engineer** assessment at agriportance (TestGorilla, 60–90 min).

## Design

- **Font:** Space Mono
- **Theme:** Dark mode, white text, colored highlights (cyan, green, amber, violet, rose, blue)
- **Sections:** Dashboard, Concepts (with error handling & talking points), Practice (quizzes + code), Cheat Sheet, Diagrams, Simulator, Progress

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (or the port shown).

## Deploy to GitHub & Vercel

1. Create a new repository on GitHub (e.g. `agriportance-devops-prep`).
2. In this folder, run:

```bash
git init
git add .
git commit -m "Agriportance DevOps prep app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

3. If Vercel is connected to your GitHub account: go to [vercel.com](https://vercel.com), import this repo, and deploy. Vercel will detect Next.js and build automatically.

## Build

```bash
npm run build
npm start
```

## Structure

- `app/` — Next.js App Router (Dashboard, Learn, Practice, Cheat Sheet, Diagrams, Simulator, Progress)
- `components/` — Nav, AsciiDiagram
- `lib/` — domains, concepts (with errorHandling, talkingPoints, ascii), quizzes (with conceptId), code challenges, cheatsheet, diagrams

Content: Linux, IaC (Terraform/Ansible), CI/CD, Containers (Docker/K8s), Backend (Python/Go), SQL, Git, Cloud, DevSecOps, Communication. Each concept has tests, possible errors, and interview talking points.
