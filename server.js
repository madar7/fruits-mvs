const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
require('dotenv').config();

const fruitRoutes = require('./routes/fruitRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/fruits', fruitRoutes);

// Serve static view
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'fruits.html'));
});

// Test DB connection on start
const db = require('./config/db');
db.query('SELECT 1')
  .then(() => console.log('✅ Database connected'))
  .catch(err => console.error('❌ DB connection failed:', err.message));

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});