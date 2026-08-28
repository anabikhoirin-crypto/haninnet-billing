# HaninNet Billing System

React + Vite + Express + SQLite billing application exported from Google AI Studio.

## Local
Requirements: Node.js 20+.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build
```bash
npm run build
npm start
```

## Render
See `DEPLOY-RENDER.md` and `render.yaml`.

### Storage warning
The current app uses a local SQLite database and local uploads. Free Render web services have ephemeral filesystem storage, so this setup is suitable for testing/demo use, not reliable production billing records. For production, migrate the database/uploads to persistent managed storage.
