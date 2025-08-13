'use strict';

const express = require('express');

const app = express();
const port = process.env.PORT || 9999;

app.use(express.json());

app.post('/random', (req, res) => {
  const { min, max } = req.body || {};

  if (typeof min !== 'number' || typeof max !== 'number') {
    return res.status(400).json({ error: 'min and max must be numbers' });
  }
  if (!Number.isFinite(min) || !Number.isFinite(max)) {
    return res.status(400).json({ error: 'min and max must be finite numbers' });
  }
  if (Math.floor(min) !== min || Math.floor(max) !== max) {
    return res.status(400).json({ error: 'min and max must be integers' });
  }
  if (max < min) {
    return res.status(400).json({ error: 'max must be greater than or equal to min' });
  }

  const value = Math.floor(Math.random() * (max - min + 1)) + min;
  return res.json({ value });
});

app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});


