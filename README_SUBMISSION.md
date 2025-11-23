Candidate ID: Naukri1125

Live app: https://your-deployment-url.vercel.app
GitHub: https://github.com/yourusername/tinylink
Video walkthrough: https://youtu.be/your-video
ChatGPT transcript: attached (or link)

Notes:
- Implemented using Next.js (App Router) + Postgres
- Routes implemented exactly as required:
  - Dashboard: /
  - Stats: /code/:code
  - Redirect: /:code (302)
  - Health: /healthz
- APIs:
  - POST /api/links (409 if code exists)
  - GET /api/links
  - GET /api/links/:code
  - DELETE /api/links/:code

How to run locally:
1. cp .env.example .env
2. npm install
3. npm run migrate
4. npm run dev
