import pkg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
  user: process.env.DB_USERNAME,
  host: process.env.DB_HOST,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

// Set search_path every time a new client connects
pool.on('connect', async (client) => {
  try {
    await client.query('SET search_path TO expensetracker');
    console.log('✅ search_path set to expensetracker for new client');
  } catch (error) {
    console.error('❌ Error setting search_path:', error.message);
  }
});

const initializeDB = async () => {
  try {
    await pool.query('CREATE SCHEMA IF NOT EXISTS expensetracker');
    await pool.query(`
      CREATE TABLE IF NOT EXISTS expensetracker.expenses (
        id SERIAL PRIMARY KEY,
        description TEXT NOT NULL,
        cost NUMERIC(10, 2) NOT NULL,
        date DATE NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('✅ Database schema and tables initialized');
  } catch (error) {
    console.error('❌ DB Initialization error:', error.message);
  }
};

initializeDB();

export default pool;
