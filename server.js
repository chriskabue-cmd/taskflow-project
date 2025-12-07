const express = require('express');
const jwt = require('jsonwebtoken');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(express.json());

// Dummy user
const users = [{ username: 'student1', password: 'password', name: 'Student One' }];

// Login route
app.post('/auth/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username && u.password === password);
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign({ username: user.username, name: user.name }, process.env.JWT_SECRET || 'secret', { expiresIn: '1h' });
  res.json({ token, user: { username: user.username, name: user.name } });
});

// Protected route
app.get('/dashboard', (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: 'Missing token' });

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    res.json({ message: `Welcome ${decoded.name}` });
  } catch {
    res.status(401).json({ message: 'Invalid token' });
  }
});

// Serve frontend
app.use(express.static(path.join(__dirname, 'taskflow-frontend', 'dist')));
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'taskflow-frontend', 'dist', 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
