const db = require('../db');

function list() {
  const data = db.read();
  // newest first
  return [...data.posts].sort((a, b) => (b.createdAt.localeCompare(a.createdAt)));
}

function findById(id) {
  const data = db.read();
  return data.posts.find(p => p.id === id) || null;
}

function create(post) {
  const data = db.read();
  data.posts.push(post);
  db.write(data);
  return post;
}

function update(post) {
  const data = db.read();
  const idx = data.posts.findIndex(p => p.id === post.id);
  if (idx >= 0) {
    data.posts[idx] = post;
    db.write(data);
    return post;
  }
  return null;
}

module.exports = {
  list,
  findById,
  create,
  update
};
