const express = require('express');
const { createClient } = require('redis');

const app = express();
const PORT = process.env.PORT || 3000;
const redisUrl = process.env.REDIS_URL || 'redis://redis:6379';

const client = createClient({ url: redisUrl });
client.connect().catch(() => {});

app.get('/healthz', (req, res) => res.status(200).send('OK'));

app.get('/', async (req, res) => {
  try {
    const count = client.isOpen ? await client.incr('visits') : 0;
    res.send(`<h1>Visitor Counter</h1><p>Visits: ${count}</p>`);
  } catch (err) {
    res.status(500).send('Redis error');
  }
});

app.listen(PORT, () => {});