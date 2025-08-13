const path = require('path');
const express = require('express');
const session = require('express-session');
const cors = require('cors');

const db = require('./db'); // loads/initializes data.json
const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');
const profileRoutes = require('./routes/profile');

const app = express();

// ===== Global Safe/Unsafe toggle (default: SAFE) =====
app.locals.SAFE_MODE = true;

// ===== Middleware =====
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: 'html-injection-demo-secret',
  resave: false,
  saveUninitialized: false
}));

// Static
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use('/', express.static(path.join(__dirname, '..', 'frontend')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api/posts', postRoutes);

// Safe/Unsafe toggle
app.get('/api/mode', (req, res) => {
  res.json({ safe: !!req.app.locals.SAFE_MODE });
});
app.post('/api/mode', (req, res) => {
  const { safe } = req.body || {};
  req.app.locals.SAFE_MODE = !!safe;
  res.json({ safe: !!req.app.locals.SAFE_MODE });
});

// Health
app.get('/health', (req, res) => res.send('OK'));

// Start
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running http://localhost:${PORT}`);
  console.log(`🛡️  Safe mode: ${app.locals.SAFE_MODE ? 'ON (escaped)' : 'OFF (unsafe)'}`);
});
