import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, 'civicard.db');

export const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA journal_mode = WAL;

  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL,
    province TEXT NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS saved_services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_email TEXT NOT NULL,
    service_id TEXT NOT NULL,
    created_at TEXT NOT NULL,
    UNIQUE(user_email, service_id)
  );

  CREATE TABLE IF NOT EXISTS comparison_history (
    id TEXT PRIMARY KEY,
    user_email TEXT NOT NULL,
    title TEXT NOT NULL,
    service_ids TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
`);

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  const [salt, key] = storedHash.split(':');
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return crypto.timingSafeEqual(Buffer.from(key, 'hex'), Buffer.from(derived, 'hex'));
}

export function ensureDemoUser() {
  const now = new Date().toISOString();
  const existing = db
    .prepare('SELECT email FROM users WHERE email = ?')
    .get('maya.tremblay@canada.ca');
  if (!existing) {
    db.prepare(
      `INSERT INTO users (email, full_name, province, password_hash, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?)`
    ).run(
      'maya.tremblay@canada.ca',
      'Maya Tremblay',
      'Ontario (ON)',
      hashPassword('DemoPass123!'),
      now,
      now
    );
    db.prepare(
      `INSERT OR IGNORE INTO saved_services (user_email, service_id, created_at)
       VALUES (?, ?, ?)`
    ).run('maya.tremblay@canada.ca', 'cra-tax', now);
  }
}

ensureDemoUser();

export function getUserPayload(email) {
  const normalized = email.trim().toLowerCase();
  const userRow = db
    .prepare('SELECT email, full_name, province FROM users WHERE email = ?')
    .get(normalized);

  if (!userRow) return null;

  const savedRows = db
    .prepare(
      'SELECT service_id FROM saved_services WHERE user_email = ? ORDER BY id DESC'
    )
    .all(normalized);

  const compRows = db
    .prepare(
      'SELECT id, title, service_ids, created_at FROM comparison_history WHERE user_email = ? ORDER BY rowid DESC'
    )
    .all(normalized);

  return {
    user: {
      fullName: userRow.full_name,
      email: userRow.email,
      province: userRow.province,
    },
    savedServices: savedRows.map((r) => r.service_id),
    comparisons: compRows.map((r) => ({
      id: r.id,
      title: r.title,
      serviceIds: JSON.parse(r.service_ids),
      createdAt: r.created_at,
    })),
  };
}
