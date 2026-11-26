import 'dotenv/config';
import app from './app.js';

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n  PedalPro Cycling server running  →  http://localhost:${PORT}\n`);
});
