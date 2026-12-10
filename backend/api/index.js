// Vercel serverless entry: exports the Express app (no app.listen here).
import '../src/config/env.js'; // MUST be first (loads .env locally; Vercel uses dashboard env vars)
import app from '../src/app.js';

export default app;
