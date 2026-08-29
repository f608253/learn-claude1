const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Open database connection
const db = new sqlite3.Database('./events.db');

// Initialize database with schema.sql
const fs = require('fs');
const schemaPath = path.join(__dirname, 'schema.sql');
const schemaSQL = fs.readFileSync(schemaPath, 'utf8');

function initDatabase() {
  db.exec(schemaSQL, (err) => {
    if (err) {
      console.error('Database initialization error:', err.message);
    } else {
      console.log('Database initialized successfully');
    }
  });
}

module.exports = {
  db: db,
  init: initDatabase,
  getDb: () => db
};