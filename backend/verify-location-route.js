require('dotenv').config({ path: '.env' });
const app = require('./src/server');

setTimeout(async () => {
  try {
    const response = await fetch('http://localhost:5000/api/v1/locations');
    const body = await response.text();
    console.log('HTTP', response.status, body);
  } catch (error) {
    console.error('REQUEST ERROR', error.message);
    process.exit(1);
  }
  process.exit(0);
}, 1500);
