import dotenv from 'dotenv';

// Load the project's .env before anything else and let it win over machine-level
// variables, so a stale global GEMINI_API_KEY / MONGODB_URI cannot silently
// shadow the configuration committed to this project's local setup.
dotenv.config({ override: true });
