// Minimal test server to identify startup issues
require('dotenv').config();
const express = require('express');

console.log('Starting test server...');

try {
  const app = express();
  const PORT = process.env.PORT || 5000;
  
  app.get('/', (req, res) => {
    res.json({ message: 'Test server running' });
  });
  
  app.listen(PORT, () => {
    console.log(`Test server running on port ${PORT}`);
  });
} catch (error) {
  console.error('Server startup error:', error);
}
