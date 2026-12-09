import { startServer } from './app.js';

startServer().catch((error) => {
  console.error('CampusConnect could not start:', error.message);
  process.exitCode = 1;
});
