const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, 'data.json');

if (!fs.existsSync(dataPath)) {
  fs.writeFileSync(dataPath, JSON.stringify({ users: [], posts: [] }, null, 2));
}

const data = JSON.parse(fs.readFileSync(dataPath));

function save() {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

module.exports = { data, save };


