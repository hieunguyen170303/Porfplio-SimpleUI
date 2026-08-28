# AI-Powered Mini Portfolio

A modern, fast, and highly automated portfolio website built with **React (Next.js)**, **Nextra**, **Supabase**, and **Tailwind CSS**. It supports multi-language i18n (English/Vietnamese) and features a completely automated pipeline for generating project case studies using Google's Gemini AI.

## 🚀 Key Features
- **Auto-Generate Case Studies**: Automatically fetch your GitHub repository data and generate complete, well-formatted MDX case studies using AI.
- **Supabase Integration**: Real-time project grids, contact form messages, and view tracking powered by PostgreSQL and Supabase.
- **Nextra MDX**: Beautiful, developer-friendly documentation pages for every project.
- **Bilingual (i18n)**: Out-of-the-box support for English and Vietnamese translations.

## 🛠️ Tech Stack
- **Frontend**: Next.js (Pages Router), React, Tailwind CSS
- **Content**: Nextra, MDX
- **Backend & DB**: Supabase (PostgreSQL), `@supabase/supabase-js`, `@supabase/server`
- **Automation AI**: Google Gemini AI (`gemini-flash-latest`)
- **Localization**: `next-i18next`

---

## 💻 Getting Started (Local Development)

### 1. Install Dependencies
Make sure you have Node.js installed, then run:
```bash
npm install
```

### 2. Set Up Environment Variables
Create a `.env.local` file in the root of the project (you can copy from `.env.local.example`):
```bash
cp .env.local.example .env.local
```

Fill in the required sensitive API keys. **Never commit `.env.local` to version control!**
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_URL=your_supabase_url
SUPABASE_SECRET_KEY=your_supabase_secret_key

# For AI Project Generation
GITHUB_TOKEN=ghp_your_personal_access_token
GEMINI_API_KEY=AIza_your_gemini_key
```

### 3. Run the Development Server
```bash
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000) to see your portfolio running locally. English is available at `/en`.

---

## 🤖 Auto-Generating Projects (CLI)

You don't need to manually write markdown files for your portfolio anymore! You can use the custom CLI script to let AI fetch your repository code and write the case study for you.

Run the following command, passing the link to your GitHub repository:
```bash
npm run generate-project https://github.com/your-username/your-repo
```

**What this script does:**
1. Calls the GitHub API to fetch your repository details and `README.md`.
2. Sends the code to Google's Gemini AI to write an engaging MDX case study.
3. Automatically creates the `pages/projects/<slug>.mdx` file.
4. Adds the project to your Nextra `_meta.json` navigation sidebar.
5. Securely inserts a new record into your Supabase database so it appears on the home page!

*(Note: If you get a `503 Unavailable` error from Gemini, it just means Google's servers are experiencing high traffic. Try again in 1-2 minutes!)*

---

## ✍️ Adding a Project Manually

If the AI is unavailable, you can easily add a project in 3 simple steps:

1. **Create the MDX file**: Inside `pages/projects/`, create a file like `your-project.mdx`. Copy the content from an existing project (like `grabfood.mdx`) and keep the `<ProjectHeader slug="your-project" />` at the top.
2. **Update the Sidebar**: Open `pages/projects/_meta.json` and add your project so it appears in the menu:
   ```json
   {
     "your-project": { "title": "Your Project Name" }
   }
   ```
3. **Add to Database**: Open your Supabase Dashboard, go to the `projects` table, and insert a new row. Ensure the `slug` perfectly matches your filename (e.g., `your-project`). Fill in the title, description, and tech stack.

That's it! Your project will automatically appear on the homepage grid.

---

## 📦 Deployment

When you're ready to deploy your portfolio to the internet (e.g. Vercel or Netlify), just connect your GitHub repository and let the platform automatically run the build command:

```bash
npm run build
```

*Note: Make sure to add all the variables from your `.env.local` into your deployment platform's Environment Variables settings.*
