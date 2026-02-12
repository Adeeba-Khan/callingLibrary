const express = require('express');
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Import router
const booksRouter = require('./routes/books');

// Use router
app.use('/books', booksRouter);

// Start server
app.listen(4000, () => {
  console.log("Library server running on port 4000");
});
