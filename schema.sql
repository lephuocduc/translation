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

CREATE TABLE IF NOT EXISTS flashcards (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_email TEXT NOT NULL,
  front TEXT NOT NULL,
  back TEXT NOT NULL,
  example TEXT NOT NULL DEFAULT '',
  note TEXT NOT NULL DEFAULT '',
  topic TEXT NOT NULL DEFAULT '',
  reps INTEGER NOT NULL DEFAULT 0,
  interval_days REAL NOT NULL DEFAULT 0,
  ease REAL NOT NULL DEFAULT 2.5,
  lapses INTEGER NOT NULL DEFAULT 0,
  due_at INTEGER NOT NULL DEFAULT 0,
  last_rating TEXT NOT NULL DEFAULT '',
  created_at TEXT DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_flashcards_user_due ON flashcards (user_email, due_at ASC);
CREATE UNIQUE INDEX IF NOT EXISTS idx_flashcards_user_front ON flashcards (user_email, LOWER(TRIM(front)));
