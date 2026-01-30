import express from 'express';
import fetch from 'node-fetch';

const app = express();
const PORT = process.env.PORT || 3000;

const TARGET_API_URL = 'https://jsonplaceholder.typicode.com/todos/1';

app.get('/relay', async (req, res) => {
  try {
    const response = await fetch(TARGET_API_URL);
    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: 'bhago gaon walo relay phat gaya', details: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Relay yeha chal raha hai http://localhost:${PORT}`);
});

