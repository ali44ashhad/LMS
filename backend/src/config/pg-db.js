import pg from 'pg';
import dotenv from 'dotenv';
import { readFileSync } from 'node:fs';

dotenv.config();

const { Pool } = pg;
// RDS often uses a cert chain Node does not trust by default.
// Prefer a CA file when provided; otherwise allow SSL without CA verification
// (same pattern as Nesta-toys-Backend).
const ssl = process.env.SSL === 'true'
    ? process.env.DB_SSL_CA_FILE
        ? {
            rejectUnauthorized: true,
            ca: readFileSync(process.env.DB_SSL_CA_FILE, 'utf8'),
        }
        : { rejectUnauthorized: false }
    : false;

const pool = new Pool({
    user: process.env.DB_USER || 'admin',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_DATABASE || 'mydb',
    password: process.env.DB_PASSWORD,
    port: Number(process.env.DB_PORT) || 5432,
    ssl,
    max: 20,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 2000,
});

// Get schema from environment (nesta for production, nestalocal for development)
export const DB_SCHEMA = process.env.DB_SCHEMA || 'nesta';

pool.on('error', (err) => {
    console.error('Unexpected error on idle client', err);
});

export default pool;
