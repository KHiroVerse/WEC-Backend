import pool from '../config/db.js';

export const createUser = async (username, email, password) => {
  const query = 'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING id, username, email, created_at';
  const values = [username, email, password];
  const { rows } = await pool.query(query, values);
  return rows[0];
};

export const findUserByEmail = async (email) => {
  const query = 'SELECT * FROM users WHERE email = $1';
  const values = [email];
  const { rows } = await pool.query(query, values);
  return rows[0];
};

export const findUserByUsername = async (username) => {
  const query = 'SELECT * FROM users WHERE username = $1';
  const values = [username];
  const { rows } = await pool.query(query, values);
  return rows[0];
};