const { Pool } = require('pg');
require('dotenv').config(); // This line loads the .env file

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'alzheimers_research',
  // The password is now securely loaded from the environment variable
  password: process.env.DB_PASSWORD,
  port: 5432,
});

module.exports = pool;