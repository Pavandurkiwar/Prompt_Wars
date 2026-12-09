import { startServer } from './app.js';

startServer().catch((error) => {
  console.error('AURORA AI could not start:', error.message);
  process.exitCode = 1;
});
