# Deploy to GitHub & Vercel

Your app is committed locally. To send it to GitHub and have Vercel deploy it:

## 1. Create a GitHub repo

- Go to [github.com/new](https://github.com/new)
- Repository name: e.g. `agriportance-devops-prep`
- Leave "Add a README" **unchecked** (you already have one)
- Create repository

## 2. Push this project to GitHub

In your terminal, from the project folder:

```bash
cd /Users/florencenwadinso/job
git remote add origin https://github.com/YOUR_USERNAME/agriportance-devops-prep.git
git push -u origin main
```

Replace `YOUR_USERNAME` and `agriportance-devops-prep` with your GitHub username and repo name.

## 3. Deploy on Vercel

- Go to [vercel.com](https://vercel.com) and sign in (with GitHub if needed)
- Click **Add New** → **Project**
- Import the repository you just pushed
- Vercel will detect Next.js; click **Deploy**
- Your app will be live at `https://your-project.vercel.app`

If Vercel is already connected to your GitHub account, new pushes to `main` will trigger automatic deployments.
