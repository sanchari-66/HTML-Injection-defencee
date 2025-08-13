const path = require('path');
const express = require('express');
const multer = require('multer');

const User = require('../models/User');

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
  filename: (req, file, cb) => {
    const ext = (path.extname(file.originalname || '') || '').toLowerCase();
    cb(null, Date.now() + '-' + Math.round(Math.random() * 1e9) + ext);
  }
});
const upload = multer({ storage });

function requireAuth(req, res, next) {
  if (!req.session.userId) return res.status(401).json({ error: 'Not logged in' });
  next();
}

// Update profile (name, phone, instagram, profilePic)
router.post('/', requireAuth, upload.single('profilePic'), (req, res) => {
  const me = User.findById(req.session.userId);
  if (!me) return res.status(404).json({ error: 'User not found' });

  const { name, phone, instagram } = req.body || {};
  if (name !== undefined) me.name = name;
  if (phone !== undefined) me.phone = phone;
  if (instagram !== undefined) me.instagram = instagram;
  if (req.file) me.profilePic = `/uploads/${req.file.filename}`;

  User.update(me);
  res.json({ message: 'Profile updated', user: User.publicUser(me) });
});

module.exports = router;
