'use strict';

/**
 * Database connection pool with automatic in-memory SQLite fallback.
 * If a real MySQL instance is configured and reachable, mysql2 is used.
 * Otherwise, Node.js 22 built-in SQLite is used with seed data preloaded.
 */

const fs = require('fs');
const path = require('path');
const env = require('./env');

let activePool = null;
let isSqliteMode = false;

// -----------------------------------------------------------------------------
// In-Memory SQLite Implementation (Zero native dependencies, Node 22 built-in)
// -----------------------------------------------------------------------------
function createSqliteAdapter() {
  const { DatabaseSync } = require('node:sqlite');
  const db = new DatabaseSync(':memory:');

  // Initialize SQLite schema
  db.exec('PRAGMA foreign_keys = ON;');
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS careers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      slug TEXT NOT NULL UNIQUE,
      description TEXT NOT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS skills (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE,
      slug TEXT NOT NULL UNIQUE,
      category TEXT,
      description TEXT,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS user_profiles (
      user_id INTEGER PRIMARY KEY,
      education_level TEXT,
      experience_level TEXT,
      weekly_study_hours INTEGER NOT NULL DEFAULT 5,
      learning_format TEXT NOT NULL DEFAULT 'mixed',
      target_career_id INTEGER,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS career_skills (
      career_id INTEGER NOT NULL,
      skill_id INTEGER NOT NULL,
      required_level INTEGER NOT NULL,
      importance INTEGER NOT NULL DEFAULT 2,
      PRIMARY KEY (career_id, skill_id)
    );

    CREATE TABLE IF NOT EXISTS user_skills (
      user_id INTEGER NOT NULL,
      skill_id INTEGER NOT NULL,
      current_level INTEGER NOT NULL,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      PRIMARY KEY (user_id, skill_id)
    );

    CREATE TABLE IF NOT EXISTS skill_assessments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      career_id INTEGER NOT NULL,
      readiness_score REAL NOT NULL,
      result_json TEXT NOT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS roadmaps (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      career_id INTEGER NOT NULL,
      assessment_id INTEGER,
      title TEXT NOT NULL,
      summary TEXT,
      weekly_hours INTEGER NOT NULL,
      total_weeks INTEGER NOT NULL,
      ai_generated INTEGER NOT NULL DEFAULT 1,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS roadmap_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      roadmap_id INTEGER NOT NULL,
      phase_number INTEGER NOT NULL,
      phase_title TEXT NOT NULL,
      item_order INTEGER NOT NULL,
      skill_id INTEGER,
      title TEXT NOT NULL,
      description TEXT,
      duration_weeks REAL NOT NULL,
      status TEXT NOT NULL DEFAULT 'not_started',
      completed_at DATETIME,
      FOREIGN KEY (roadmap_id) REFERENCES roadmaps(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS quiz_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      skill_id INTEGER NOT NULL,
      correct_count INTEGER NOT NULL,
      total_questions INTEGER NOT NULL,
      estimated_level INTEGER NOT NULL,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      career_id INTEGER,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      difficulty TEXT NOT NULL DEFAULT 'starter',
      estimated_hours INTEGER NOT NULL,
      deliverables TEXT NOT NULL,
      skill_ids TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'suggested',
      ai_generated INTEGER NOT NULL DEFAULT 1,
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS study_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      roadmap_item_id INTEGER,
      title TEXT NOT NULL,
      planned_date TEXT NOT NULL,
      planned_minutes INTEGER NOT NULL,
      completed_minutes INTEGER NOT NULL DEFAULT 0,
      status TEXT NOT NULL DEFAULT 'planned',
      created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  // Seed data
  try {
    const seedFile = path.join(__dirname, '..', 'database', 'seed.sql');
    if (fs.existsSync(seedFile)) {
      const seedContent = fs.readFileSync(seedFile, 'utf8');
      const stmts = [];
      let cur = '';
      let inString = false;
      let inComment = false;
      for (let i = 0; i < seedContent.length; i++) {
        const c = seedContent[i];
        const next = seedContent[i + 1];
        if (inComment) {
          if (c === '\n') inComment = false;
          continue;
        }
        if (!inString && c === '-' && next === '-') {
          inComment = true;
          i++;
          continue;
        }
        if (c === "'" && (i === 0 || seedContent[i - 1] !== '\\')) {
          inString = !inString;
          cur += c;
        } else if (c === ';' && !inString) {
          if (cur.trim()) stmts.push(cur.trim());
          cur = '';
        } else {
          cur += c;
        }
      }
      if (cur.trim()) stmts.push(cur.trim());

      for (const stmt of stmts) {
        if (!stmt.startsWith('SET ')) {
          db.exec(stmt);
        }
      }
    }
  } catch (err) {
    console.warn('[db] Note: error loading seed into SQLite:', err.message);
  }

  // Pre-seed a default demo user so login/testing is effortless if needed
  try {
    const bcrypt = require('bcryptjs');
    const demoHash = bcrypt.hashSync('Password123!', 10);
    db.exec(`INSERT OR IGNORE INTO users (id, name, email, password_hash) VALUES (1, 'Demo User', 'demo@example.com', '${demoHash}')`);
    db.exec(`INSERT OR IGNORE INTO user_profiles (user_id, target_career_id) VALUES (1, 2)`);
  } catch (_) {}

  // Register custom SQLite functions for MySQL compatibility
  try {
    db.function('DATE_FORMAT', (d, fmt) => (d ? String(d).slice(0, 10) : null));
  } catch (_) {}

  // Helper to translate MySQL dialect to SQLite
  function translateQuery(sql, params = []) {
    let rewrittenSql = sql;
    let rewrittenParams = [];

    // MySQL specific rewrites
    rewrittenSql = rewrittenSql
      .replace(/DATE_FORMAT\(DATE_SUB\(planned_date,\s*INTERVAL\s+WEEKDAY\(planned_date\)\s+DAY\),\s*'%Y-%m-%d'\)/gi, "date(planned_date, '-' || ((strftime('%w', planned_date) + 6) % 7) || ' days')")
      .replace(/DATE_SUB\(planned_date,\s*INTERVAL\s+WEEKDAY\(planned_date\)\s+DAY\)/gi, "date(planned_date, '-' || ((strftime('%w', planned_date) + 6) % 7) || ' days')")
      .replace(/JSON_EXTRACT\(([^,]+),\s*'([^']+)'\)/gi, 'json_extract($1, \'$2\')')
      .replace(/DATE_FORMAT\(([^,]+),\s*'%Y-%m-%d'\)/gi, '$1')
      .replace(/ON\s+DUPLICATE\s+KEY\s+UPDATE\s+current_level\s*=\s*VALUES\(\s*current_level\s*\)/gi, 'ON CONFLICT(user_id, skill_id) DO UPDATE SET current_level = excluded.current_level')
      .replace(/INSERT IGNORE INTO/gi, 'INSERT OR IGNORE INTO')
      .replace(/FIELD\(\s*status,\s*'in_progress',\s*'suggested',\s*'completed'\s*\)/gi, "CASE status WHEN 'in_progress' THEN 1 WHEN 'suggested' THEN 2 WHEN 'completed' THEN 3 ELSE 4 END")
      .replace(/FIELD\(\s*i\.status,\s*'in_progress',\s*'not_started'\s*\)/gi, "CASE i.status WHEN 'in_progress' THEN 1 WHEN 'not_started' THEN 2 ELSE 3 END")
      .replace(/NOW\(\)/gi, 'CURRENT_TIMESTAMP');

    // Handle parameter arrays for IN (?) and VALUES ?
    let paramIndex = 0;
    const parts = rewrittenSql.split('?');
    let rebuilt = parts[0];

    for (let i = 0; i < parts.length - 1; i++) {
      const p = params[paramIndex++];
      if (Array.isArray(p)) {
        if (p.length > 0 && Array.isArray(p[0])) {
          // VALUES ? bulk insert: [[val1, val2], [val3, val4]]
          const rowPlaceholders = p.map((row) => {
            rewrittenParams.push(...row);
            return `(${row.map(() => '?').join(', ')})`;
          });
          rebuilt += rowPlaceholders.join(', ') + parts[i + 1];
        } else if (p.length === 0) {
          rebuilt += 'NULL' + parts[i + 1];
        } else {
          // IN (?) list: [1, 2, 3]
          const placeholders = p.map(() => '?').join(', ');
          rewrittenParams.push(...p);
          rebuilt += placeholders + parts[i + 1];
        }
      } else {
        rewrittenParams.push(p);
        rebuilt += '?' + parts[i + 1];
      }
    }

    return { sql: rebuilt, params: rewrittenParams };
  }

  async function execute(sql, params = []) {
    const { sql: finalSql, params: finalParams } = translateQuery(sql, params);
    const trimmed = finalSql.trim();
    const isSelect = /^SELECT\b/i.test(trimmed);

    try {
      const stmt = db.prepare(finalSql);
      if (isSelect) {
        const rows = stmt.all(...finalParams);
        return [rows, []];
      } else {
        const info = stmt.run(...finalParams);
        return [{
          insertId: Number(info.lastInsertRowid || 0),
          affectedRows: Number(info.changes || 0),
        }, []];
      }
    } catch (err) {
      // Map SQLite UNIQUE constraint error to MySQL code for authService
      if (err.message && err.message.includes('UNIQUE constraint failed')) {
        const e = new Error(err.message);
        e.code = 'ER_DUP_ENTRY';
        throw e;
      }
      throw err;
    }
  }

  const sqlitePool = {
    query: execute,
    getConnection: async () => ({
      query: execute,
      beginTransaction: async () => { db.exec('BEGIN'); },
      commit: async () => { db.exec('COMMIT'); },
      rollback: async () => { db.exec('ROLLBACK'); },
      release: () => {},
    }),
    end: async () => {},
  };

  return sqlitePool;
}

// -----------------------------------------------------------------------------
// Initialize Connection
// -----------------------------------------------------------------------------
function getPool() {
  if (activePool) return activePool;

  // If DB_HOST is explicitly given and NOT localhost/mock, try mysql2
  if (env.db.hasConfig && env.db.host !== 'localhost' && env.db.host !== '127.0.0.1') {
    try {
      const mysql = require('mysql2/promise');
      activePool = mysql.createPool({
        host: env.db.host,
        port: env.db.port,
        user: env.db.user,
        password: env.db.password,
        database: env.db.name,
        charset: 'utf8mb4',
        waitForConnections: true,
        connectionLimit: 10,
        queueLimit: 0,
        decimalNumbers: true,
      });
      return activePool;
    } catch (err) {
      console.warn('[db] MySQL initialization failed, using in-memory SQLite:', err.message);
    }
  }

  console.log('[db] Using in-memory SQLite store with pre-seeded careers and skills');
  isSqliteMode = true;
  activePool = createSqliteAdapter();
  return activePool;
}

const pool = new Proxy({}, {
  get: (target, prop) => {
    const p = getPool();
    if (typeof p[prop] === 'function') {
      return p[prop].bind(p);
    }
    return p[prop];
  },
});

async function checkConnection() {
  try {
    const [rows] = await pool.query('SELECT 1 AS ok');
    return rows && rows[0] && rows[0].ok === 1;
  } catch (err) {
    if (!isSqliteMode) {
      console.warn('[db] MySQL connection failed. Falling back to in-memory SQLite database.');
      isSqliteMode = true;
      activePool = createSqliteAdapter();
      return true;
    }
    throw err;
  }
}

async function ensureSchema() {
  if (isSqliteMode) {
    return; // Already initialized in SQLite adapter
  }
  const file = path.join(__dirname, '..', 'database', 'migration_002_features.sql');
  if (!fs.existsSync(file)) return;
  const sql = fs.readFileSync(file, 'utf8')
    .split('\n')
    .filter((line) => !line.trim().startsWith('--'))
    .join('\n');
  const statements = sql.split(';').map((s) => s.trim()).filter(Boolean);
  for (const stmt of statements) {
    await pool.query(stmt);
  }
}

module.exports = { pool, checkConnection, ensureSchema };
