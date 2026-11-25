-- Esquema SQLite / Cloudflare D1 para QUINDI: Estela de Polen
CREATE TABLE IF NOT EXISTS player_progress (
  id TEXT PRIMARY KEY,
  amber_count INTEGER NOT NULL DEFAULT 0,
  chaquira_count INTEGER NOT NULL DEFAULT 0,
  totumo_completed INTEGER NOT NULL DEFAULT 0,
  best_time_ms INTEGER,
  updated_at TEXT NOT NULL
);
