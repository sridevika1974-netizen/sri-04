import http from 'node:http';
import {
  db,
  getUserPayload,
  hashPassword,
  verifyPassword,
} from './db.mjs';

const PORT = Number(process.env.PORT || 3001);

function sendJson(res, status, data) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(data));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1e6) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      if (!body) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

export function createServer() {
  return http.createServer(async (req, res) => {
    if (req.method === 'OPTIONS') {
      sendJson(res, 204, {});
      return;
    }

    const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const pathname = url.pathname;

    try {
      if (req.method === 'GET' && pathname === '/api/health') {
        sendJson(res, 200, { ok: true, database: 'sqlite' });
        return;
      }

      if (req.method === 'POST' && pathname === '/api/auth/register') {
        const { fullName, email, province, password } = await readBody(req);
        if (!fullName || !email || !province || !password) {
          sendJson(res, 400, { error: 'Missing required fields' });
          return;
        }
        const normalized = String(email).trim().toLowerCase();
        const now = new Date().toISOString();
        const existing = db
          .prepare('SELECT email FROM users WHERE email = ?')
          .get(normalized);

        if (existing) {
          sendJson(res, 409, { error: 'Account already exists' });
          return;
        }

        db.prepare(
          `INSERT INTO users (email, full_name, province, password_hash, created_at, updated_at)
           VALUES (?, ?, ?, ?, ?, ?)`
        ).run(
          normalized,
          String(fullName).trim(),
          String(province).trim(),
          hashPassword(String(password)),
          now,
          now
        );

        db.prepare(
          `INSERT OR IGNORE INTO saved_services (user_email, service_id, created_at)
           VALUES (?, ?, ?)`
        ).run(normalized, 'cra-tax', now);

        sendJson(res, 201, getUserPayload(normalized));
        return;
      }

      if (req.method === 'POST' && pathname === '/api/auth/login') {
        const { email, password, fullName, province, isDemo } = await readBody(req);
        if (!email) {
          sendJson(res, 400, { error: 'Email is required' });
          return;
        }
        const normalized = String(email).trim().toLowerCase();
        const userRow = db
          .prepare('SELECT * FROM users WHERE email = ?')
          .get(normalized);

        if (!userRow) {
          const now = new Date().toISOString();
          const derivedName =
            fullName ||
            normalized
              .split('@')[0]
              .replace(/[._-]/g, ' ')
              .replace(/\b\w/g, (c) => c.toUpperCase()) ||
            'Citizen';
          db.prepare(
            `INSERT INTO users (email, full_name, province, password_hash, created_at, updated_at)
             VALUES (?, ?, ?, ?, ?, ?)`
          ).run(
            normalized,
            derivedName,
            province || 'Ontario (ON)',
            hashPassword(String(password || 'CivicardDemo123!')),
            now,
            now
          );
          db.prepare(
            `INSERT OR IGNORE INTO saved_services (user_email, service_id, created_at)
             VALUES (?, ?, ?)`
          ).run(normalized, 'cra-tax', now);
        } else if (!isDemo && password && !verifyPassword(String(password), userRow.password_hash)) {
          sendJson(res, 401, { error: 'Invalid credentials' });
          return;
        }

        sendJson(res, 200, getUserPayload(normalized));
        return;
      }

      if (req.method === 'GET' && pathname === '/api/user/state') {
        const email = url.searchParams.get('email');
        if (!email) {
          sendJson(res, 400, { error: 'Email is required' });
          return;
        }
        const payload = getUserPayload(email);
        if (!payload) {
          sendJson(res, 404, { error: 'User not found' });
          return;
        }
        sendJson(res, 200, payload);
        return;
      }

      if (req.method === 'PUT' && pathname === '/api/users/profile') {
        const { currentEmail, email, fullName, province } = await readBody(req);
        const lookup = String(currentEmail || email || '').trim().toLowerCase();
        const nextEmail = String(email || currentEmail || '').trim().toLowerCase();
        if (!lookup || !fullName || !province) {
          sendJson(res, 400, { error: 'Missing profile fields' });
          return;
        }

        const now = new Date().toISOString();
        db.prepare(
          `UPDATE users SET email = ?, full_name = ?, province = ?, updated_at = ? WHERE email = ?`
        ).run(nextEmail, String(fullName).trim(), String(province).trim(), now, lookup);

        if (lookup !== nextEmail) {
          db.prepare('UPDATE saved_services SET user_email = ? WHERE user_email = ?').run(
            nextEmail,
            lookup
          );
          db.prepare('UPDATE comparison_history SET user_email = ? WHERE user_email = ?').run(
            nextEmail,
            lookup
          );
        }

        sendJson(res, 200, getUserPayload(nextEmail));
        return;
      }

      if (req.method === 'POST' && pathname === '/api/services/saved/toggle') {
        const { email, serviceId } = await readBody(req);
        if (!email || !serviceId) {
          sendJson(res, 400, { error: 'Email and serviceId are required' });
          return;
        }
        const normalized = String(email).trim().toLowerCase();
        const existing = db
          .prepare(
            'SELECT id FROM saved_services WHERE user_email = ? AND service_id = ?'
          )
          .get(normalized, String(serviceId));

        if (existing) {
          db.prepare(
            'DELETE FROM saved_services WHERE user_email = ? AND service_id = ?'
          ).run(normalized, String(serviceId));
        } else {
          db.prepare(
            'INSERT INTO saved_services (user_email, service_id, created_at) VALUES (?, ?, ?)'
          ).run(normalized, String(serviceId), new Date().toISOString());
        }

        const payload = getUserPayload(normalized);
        sendJson(res, 200, { savedServices: payload ? payload.savedServices : [] });
        return;
      }

      if (req.method === 'POST' && pathname === '/api/comparisons') {
        const { email, id, title, serviceIds, createdAt } = await readBody(req);
        if (!email || !title || !Array.isArray(serviceIds)) {
          sendJson(res, 400, { error: 'Invalid comparison payload' });
          return;
        }
        const normalized = String(email).trim().toLowerCase();
        const sortedKey = [...serviceIds].sort().join('|');
        const existingRows = db
          .prepare('SELECT id, service_ids FROM comparison_history WHERE user_email = ?')
          .all(normalized);

        const duplicate = existingRows.some(
          (row) => [...JSON.parse(row.service_ids)].sort().join('|') === sortedKey
        );

        if (!duplicate) {
          db.prepare(
            `INSERT INTO comparison_history (id, user_email, title, service_ids, created_at)
             VALUES (?, ?, ?, ?, ?)`
          ).run(
            String(id || `cmp-${Date.now()}`),
            normalized,
            String(title),
            JSON.stringify(serviceIds),
            String(createdAt || new Date().toLocaleDateString())
          );
        }

        const payload = getUserPayload(normalized);
        sendJson(res, 201, { comparisons: payload ? payload.comparisons : [] });
        return;
      }

      if (req.method === 'DELETE' && pathname.startsWith('/api/comparisons/')) {
        const comparisonId = decodeURIComponent(
          pathname.replace('/api/comparisons/', '')
        );
        const email = url.searchParams.get('email');
        if (!email || !comparisonId) {
          sendJson(res, 400, { error: 'Email and comparison id are required' });
          return;
        }
        const normalized = email.trim().toLowerCase();
        db.prepare(
          'DELETE FROM comparison_history WHERE id = ? AND user_email = ?'
        ).run(comparisonId, normalized);

        const payload = getUserPayload(normalized);
        sendJson(res, 200, { comparisons: payload ? payload.comparisons : [] });
        return;
      }

      sendJson(res, 404, { error: 'Not found' });
    } catch (err) {
      sendJson(res, 500, {
        error: err instanceof Error ? err.message : 'Internal server error',
      });
    }
  });
}

if (process.argv[1] && process.argv[1].endsWith('index.mjs')) {
  const server = createServer();
  server.listen(PORT, () => {
    console.log(`CiviCard SQLite API running on http://localhost:${PORT}`);
  });
}
