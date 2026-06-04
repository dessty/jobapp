# Steve Delor — Resume Automation App

AI-powered job application engine. Paste a JD, get a tailored resume, cover letter, and custom question answers in seconds.

---

## Deploy to Vercel (15 minutes, free)

### Step 1 — Get your Anthropic API key

1. Go to https://console.anthropic.com
2. Click **API Keys** → **Create Key**
3. Copy the key (starts with `sk-ant-...`) — you'll need it in Step 4

---

### Step 2 — Put the code on GitHub

If you have Git installed, run these commands in your terminal from inside this folder:

```bash
git init
git add .
git commit -m "Initial commit"
```

Then:
1. Go to https://github.com/new
2. Create a new **private** repository called `resume-automation`
3. Copy the two commands GitHub shows you under "push an existing repository" — they look like:

```bash
git remote add origin https://github.com/YOUR_USERNAME/resume-automation.git
git push -u origin main
```

---

### Step 3 — Connect to Vercel

1. Go to https://vercel.com and sign up / log in with your GitHub account
2. Click **Add New → Project**
3. Find and import your `resume-automation` repo
4. Vercel will auto-detect it as a Next.js app — leave all settings as default
5. **Don't click Deploy yet** — go to Step 4 first

---

### Step 4 — Add your API key (critical)

Still on the Vercel "Configure Project" screen:

1. Scroll down to **Environment Variables**
2. Add this:
   - **Name:** `ANTHROPIC_API_KEY`
   - **Value:** `sk-ant-...` (your key from Step 1)
3. Make sure all three checkboxes are checked: Production, Preview, Development

---

### Step 5 — Deploy

Click **Deploy**. Vercel builds and deploys in about 60 seconds.

Your app will be live at:
```
https://resume-automation-XXXX.vercel.app
```

Bookmark that URL. Open it on your phone. It works from anywhere.

---

## Run locally (optional)

```bash
# 1. Copy the env file
cp .env.example .env.local

# 2. Edit .env.local and paste your API key
# ANTHROPIC_API_KEY=sk-ant-...

# 3. Install dependencies
npm install

# 4. Start the dev server
npm run dev

# App is at http://localhost:3000
```

---

## How it works

```
Browser (your phone/laptop)
    │
    ├── Enters JD + company + role
    │
    └──► POST /api/claude  (Next.js API route — runs on Vercel's server)
              │
              │   Your API key lives here, never in the browser
              │
              └──► Anthropic API (claude-sonnet-4-20250514)
                        │
                        └──► Returns tailored resume JSON
                                  │
                                  └──► Browser renders review UI
                                            │
                                            └──► Download .txt files
```

**Your API key is stored as a Vercel environment variable — it never appears in the browser or in the code.**

---

## Update the app

When you want to make changes:

```bash
# Edit any file, then:
git add .
git commit -m "describe your change"
git push
```

Vercel automatically re-deploys in ~60 seconds. No other steps needed.

---

## Project structure

```
resume-app/
├── src/
│   ├── app/
│   │   ├── api/claude/route.js   ← secure API proxy (server-side)
│   │   ├── layout.js             ← root layout + fonts
│   │   ├── page.js               ← full app UI
│   │   ├── page.module.css       ← all styles
│   │   └── globals.css           ← base reset + animations
│   └── lib/
│       ├── resumeLibrary.js      ← all resume content variants + prompt builder
│       └── useApplications.js    ← localStorage hook for dashboard persistence
├── .env.example                  ← env var template
├── .gitignore
├── next.config.js
└── package.json
```

---

## Costs

- **Vercel hosting:** Free (Hobby plan covers this easily)
- **Anthropic API:** ~$0.01–0.03 per application generated (claude-sonnet-4)
- **Domain (optional):** ~$12/year if you want `resume.stevedelor.com`
