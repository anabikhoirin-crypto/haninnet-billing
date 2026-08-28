# HaninNet Billing System — Render Free Deployment

## Important
The current Node version uses SQLite (`sql.js`) and writes the database to `DB_PATH`.
Render Free web services use ephemeral local storage. The app can run, but database/uploads can be lost after a restart/redeploy. For production billing data, use persistent storage or move the database to a managed database.

## Deploy
1. Create a GitHub repository and upload this project.
2. In Render, create a **New Web Service** and connect the repository.
3. Render can use `render.yaml`, or set manually:
   - Runtime: Node
   - Build: `npm ci && npm run build`
   - Start: `npm start`
4. Set environment variables:
   - `NODE_ENV=production`
   - `JWT_SECRET` = a long random secret
   - `APP_URL` = your Render URL, e.g. `https://haninnet-billing-system.onrender.com`
   - `DB_DRIVER=sqlite`
   - `DB_PATH=./data/haninnet.db`
   - `GEMINI_API_KEY` only if the application feature requiring Gemini is enabled.
5. Deploy.
6. Test `https://YOUR-DOMAIN/api/health` and then open the main URL.

## Local test
```bash
npm install
npm run dev
```

## Production build test
```bash
npm install
npm run build
NODE_ENV=production PORT=3000 npm start
```
