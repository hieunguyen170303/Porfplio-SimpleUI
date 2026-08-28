const fs = require('fs');
const path = require('path');
const { createClient } = require('@supabase/supabase-js');

// Load environment variables from .env.local manually for the script
const envPath = path.resolve(process.cwd(), '.env.local');
if (fs.existsSync(envPath)) {
  const envConfig = fs.readFileSync(envPath, 'utf8');
  envConfig.split('\n').forEach(line => {
    line = line.replace(/\r$/, '');
    const match = line.match(/^([^=]+)=(.*)$/);
    if (match) {
      process.env[match[1].trim()] = match[2].trim();
    }
  });
}

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
const SUPABASE_SECRET_KEY = process.env.SUPABASE_SECRET_KEY;

if (!GEMINI_API_KEY) {
  console.error('Error: GEMINI_API_KEY is missing in .env.local');
  process.exit(1);
}

if (!SUPABASE_URL || !SUPABASE_SECRET_KEY) {
  console.error('Error: Supabase credentials (SUPABASE_URL, SUPABASE_SECRET_KEY) are missing in .env.local');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SECRET_KEY);

async function main() {
  const repoUrl = process.argv[2];
  if (!repoUrl) {
    console.error('Usage: npm run generate-project <github-repo-url>');
    process.exit(1);
  }

  // 1. Parse GitHub URL
  const match = repoUrl.match(/github\.com\/([^/]+)\/([^/]+)/);
  if (!match) {
    console.error('Error: Invalid GitHub URL format. Example: https://github.com/owner/repo');
    process.exit(1);
  }
  const owner = match[1];
  const repo = match[2].replace(/\.git$/, '');

  console.log(`[1/4] Fetching data for ${owner}/${repo}...`);

  // 2. Fetch Repo details
  const headers = {};
  if (GITHUB_TOKEN) {
    headers['Authorization'] = `Bearer ${GITHUB_TOKEN}`;
  }
  headers['Accept'] = 'application/vnd.github.v3+json';
  
  const repoRes = await fetch(`https://api.github.com/repos/${owner}/${repo}`, { headers });
  if (!repoRes.ok) {
    console.error(`Error fetching repo details: ${repoRes.statusText}`);
    process.exit(1);
  }
  const repoData = await repoRes.json();

  // 3. Fetch README
  const readmeRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/readme`, { headers });
  let readmeContent = '';
  if (readmeRes.ok) {
    const readmeJson = await readmeRes.json();
    readmeContent = Buffer.from(readmeJson.content, 'base64').toString('utf8');
  } else {
    console.warn('Warning: Could not fetch README. Generating based on repo details only.');
  }

  console.log('[2/4] Generating case study with Gemini AI...');

  // 4. Prompt Gemini API
  const prompt = `
You are a technical writer creating a portfolio case study in MDX format for a Next.js application (using Nextra).
Based on the following GitHub repository, write an engaging and detailed case study.

Repository Name: ${repoData.name}
Description: ${repoData.description || 'No description provided'}
Language: ${repoData.language}
Topics: ${(repoData.topics || []).join(', ')}

README Content:
${readmeContent.substring(0, 15000)}

Output a JSON object EXACTLY in the following format (no markdown code blocks, just raw JSON):
{
  "slug": "a-url-friendly-slug-for-the-project",
  "title": "A catchy title for the portfolio project",
  "short_description": "A 1-2 sentence description for the project grid card.",
  "tech_stack": ["React", "Node.js", "etc"],
  "mdx_content": "The full MDX content..."
}

Rules for mdx_content:
- Start with an import statement if needed: \`import { Callout } from 'nextra/components'\`
- Have an h1 title \`# {Title}\`
- Include a hero section (a brief intro).
- Include sections like '## Overview', '## Tech Stack', '## Key Features', and '## What I learned'.
- Use bullet points and code snippets where appropriate.
- At the very end, include a closing div and footer: \`</div>\\n\\n<Footer />\`
- Do NOT include any JSON markdown wrapping (like \`\`\`json). Just the raw JSON.
`;

  const geminiUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent';
  let aiRes;
  let aiData;
  let maxRetries = 5;
  let delayMs = 3000;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    aiRes = await fetch(geminiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-goog-api-key': GEMINI_API_KEY
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    if (aiRes.ok) {
      aiData = await aiRes.json();
      break;
    } else {
      const err = await aiRes.text();
      let errObj;
      try { errObj = JSON.parse(err); } catch(e) {}
      
      if (errObj && errObj.error && errObj.error.code === 503 && attempt < maxRetries) {
        console.warn(`[Warning] Gemini API high demand (503). Retrying in ${delayMs / 1000} seconds... (Attempt ${attempt}/${maxRetries})`);
        await new Promise(resolve => setTimeout(resolve, delayMs));
        delayMs *= 2; // Exponential backoff
      } else {
        console.error(`Error from Gemini API: ${err}`);
        process.exit(1);
      }
    }
  }
  let aiText = aiData.candidates[0].content.parts[0].text;
  
  // Clean up potential markdown formatting around the JSON output
  aiText = aiText.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();

  let generatedData;
  try {
    generatedData = JSON.parse(aiText);
  } catch (e) {
    console.error('Failed to parse JSON from AI. Raw response:', aiText);
    process.exit(1);
  }

  const { slug, title, short_description, tech_stack, mdx_content } = generatedData;

  console.log(`[3/4] Saving MDX file for ${slug}...`);

  // 5. Write MDX file
  const projectsDir = path.join(process.cwd(), 'pages', 'projects');
  if (!fs.existsSync(projectsDir)) {
    fs.mkdirSync(projectsDir, { recursive: true });
  }
  const mdxPath = path.join(projectsDir, `${slug}.mdx`);
  fs.writeFileSync(mdxPath, mdx_content);
  
  // 6. Update _meta.json
  const metaPath = path.join(projectsDir, '_meta.json');
  if (fs.existsSync(metaPath)) {
    const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
    meta[slug] = title;
    fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2));
  } else {
    fs.writeFileSync(metaPath, JSON.stringify({ [slug]: title }, null, 2));
  }

  console.log('[4/4] Inserting record into Supabase...');

  // 7. Insert to Supabase
  const { data, error } = await supabase.from('projects').insert([{
    slug,
    title,
    short_description,
    tech_stack,
    github_url: repoUrl,
    featured: false,
    display_order: 10
  }]);

  if (error) {
    console.error('Error inserting into Supabase (Row might already exist?):', error.message);
  } else {
    console.log('Successfully saved to database!');
  }

  console.log(`\nDone! Check out your new project at http://localhost:3000/projects/${slug}`);
}

main().catch(console.error);
