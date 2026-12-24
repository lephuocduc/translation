CREATE TABLE IF NOT EXISTS items (
  user_email TEXT NOT NULL,
  num INTEGER NOT NULL,
  vi TEXT NOT NULL,
  en TEXT NOT NULL DEFAULT '',
  feedback TEXT NOT NULL DEFAULT '',
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_email, num)
);

CREATE INDEX IF NOT EXISTS idx_items_user_num ON items (user_email, num DESC);

CREATE TABLE IF NOT EXISTS notes (
  user_email TEXT PRIMARY KEY,
  content TEXT NOT NULL DEFAULT '',
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);
