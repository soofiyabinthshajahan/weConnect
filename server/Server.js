const express = require('express');
const cors = require('cors');

const app = express();

const PORT = 5000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Welcome to Social Media API!' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});