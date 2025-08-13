const express = require('express');
const db = require('../db');
const { escapeHTML } = require('../utils/sanitize');
const User = require('../models/User');
const Post = require('../models/Post');

const router = express.Router();

function requireAuth(req, res, next) {
  if (!req.session.userId) return res.status(401).json({ error: 'Not logged in' });
  next();
}

// List posts (with author & replies author)
router.get('/', (req, res) => {
  const posts = Post.list().map(p => {
    const author = User.findById(p.userId);
    const replies = (p.replies || []).map(r => ({
      ...r,
      author: User.findById(r.userId) ? {
        id: r.userId,
        name: User.findById(r.userId).name,
        profilePic: User.findById(r.userId).profilePic
      } : null
    }));
    return {
      ...p,
      author: author ? { id: author.id, name: author.name, profilePic: author.profilePic } : null,
      replies
    };
  });
  res.json(posts);
});

// Create a post
router.post('/', requireAuth, (req, res) => {
  let { content } = req.body || {};
  if (!content) return res.status(400).json({ error: 'content required' });

  // Apply Safe/Unsafe
  if (req.app.locals.SAFE_MODE) content = escapeHTML(content);

  const post = {
    id: db.newId(),
    userId: req.session.userId,
    content,
    createdAt: new Date().toISOString(),
    replies: []
  };
  Post.create(post);
  res.json(post);
});

// Get single post
router.get('/:id', (req, res) => {
  const post = Post.findById(req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });

  const author = User.findById(post.userId);
  const replies = (post.replies || []).map(r => ({
    ...r,
    author: User.findById(r.userId) ? {
      id: r.userId,
      name: User.findById(r.userId).name,
      profilePic: User.findById(r.userId).profilePic
    } : null
  }));

  res.json({
    ...post,
    author: author ? { id: author.id, name: author.name, profilePic: author.profilePic } : null,
    replies
  });
});

// Reply
router.post('/:id/replies', requireAuth, (req, res) => {
  let { content } = req.body || {};
  if (!content) return res.status(400).json({ error: 'content required' });

  if (req.app.locals.SAFE_MODE) content = escapeHTML(content);

  const post = Post.findById(req.params.id);
  if (!post) return res.status(404).json({ error: 'Post not found' });

  const reply = {
    id: db.newId(),
    userId: req.session.userId,
    content,
    createdAt: new Date().toISOString()
  };
  post.replies = post.replies || [];
  post.replies.push(reply);
  Post.update(post);

  res.json({ message: 'Reply added', reply, postId: post.id });
});

module.exports = router;
