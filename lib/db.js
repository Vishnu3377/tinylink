// lib/db.js
import pkg from 'pg';
const { Pool } = pkg;

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL not set in env');
}

export const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false }
});

export async function findAllLinks() {
  const res = await pool.query('SELECT code, url, total_clicks, last_clicked FROM links ORDER BY created_at DESC');
  return res.rows;
}

export async function findLink(code) {
  const res = await pool.query('SELECT code, url, total_clicks, last_clicked FROM links WHERE code = $1', [code]);
  return res.rows[0] || null;
}

export async function insertLink(code, url) {
  await pool.query('INSERT INTO links (code, url) VALUES ($1, $2)', [code, url]);
}

export async function deleteLink(code) {
  await pool.query('DELETE FROM links WHERE code = $1', [code]);
}

export async function incrementClick(code) {
  const res = await pool.query(
    'UPDATE links SET total_clicks = total_clicks + 1, last_clicked = now() WHERE code = $1 RETURNING total_clicks, last_clicked',
    [code]
  );
  return res.rows[0];
}
