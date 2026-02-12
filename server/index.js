const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend files (HTML, CSS, JS)
app.use(express.static('public'));

// Home route
app.get('/', (req, res) => {
  res.send('KGL Groceries server is running 🛒');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
