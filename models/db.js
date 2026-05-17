const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, '..', 'database', 'database.db');
const db = new sqlite3.Database(dbPath, (error) => {
  if (error) {
    console.error('Error al conectar con la base de datos:', error.message);
  } else {
    console.log('Base de datos SQLite conectada correctamente.');
  }
});

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS cliente (
      id_cliente INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      telefono TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
});

module.exports = db;
