const express = require('express');
const cors = require('cors');
const { analyzePassword } = require('./src/analyzer');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.post('/api/analyze', (req, res) => {
  const { password } = req.body;
  if (password === undefined) {
    return res.status(400).json({ error: 'Password is required' });
  }

  const result = analyzePassword(password);
  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
