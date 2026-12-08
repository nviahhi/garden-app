const { Pool } = require('pg');
require('dotenv').config();

// Прод (Layero): LAYERO_DATABASE_URL. Локально: DATABASE_URL из .env.
const connectionString = process.env.LAYERO_DATABASE_URL || process.env.DATABASE_URL;

if (!connectionString) {
  console.error('❌ Не задана строка подключения: ни LAYERO_DATABASE_URL, ни DATABASE_URL');
  process.exit(1);
}

const pool = new Pool({
  connectionString,
});

pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('❌ Ошибка подключения к БД:', err.message);
  } else {
    console.log('✅ PostgreSQL подключён:', res.rows[0].now);
  }
});

module.exports = pool;
