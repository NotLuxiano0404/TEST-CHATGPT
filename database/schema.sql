-- Esquema SQLite opcional para exportaciones estructuradas de TEST-CHATGPT.
-- El sitio estático no necesita una base de datos para funcionar.
-- Este esquema sirve como formato de intercambio local para futuras herramientas.

PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS project_meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS idea_cards (
    idea_number INTEGER PRIMARY KEY CHECK (idea_number BETWEEN 1 AND 200),
    category TEXT NOT NULL,
    title TEXT NOT NULL UNIQUE,
    description TEXT NOT NULL,
    is_saved INTEGER NOT NULL DEFAULT 0 CHECK (is_saved IN (0, 1))
);

CREATE INDEX IF NOT EXISTS idx_ideas_category ON idea_cards(category);
CREATE INDEX IF NOT EXISTS idx_ideas_saved ON idea_cards(is_saved);

CREATE TABLE IF NOT EXISTS feature_catalog (
    feature_id TEXT PRIMARY KEY,
    display_name TEXT NOT NULL,
    storage_description TEXT NOT NULL,
    is_enabled INTEGER NOT NULL DEFAULT 1 CHECK (is_enabled IN (0, 1))
);

CREATE TABLE IF NOT EXISTS personal_tasks (
    task_id TEXT PRIMARY KEY,
    title TEXT NOT NULL CHECK (length(title) <= 120),
    is_complete INTEGER NOT NULL DEFAULT 0 CHECK (is_complete IN (0, 1)),
    created_at TEXT NOT NULL,
    updated_at TEXT
);

CREATE INDEX IF NOT EXISTS idx_tasks_status ON personal_tasks(is_complete, created_at);

CREATE TABLE IF NOT EXISTS notebooks (
    notebook_id TEXT PRIMARY KEY,
    title TEXT NOT NULL CHECK (length(title) <= 50),
    body TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS reading_bookmarks (
    bookmark_id TEXT PRIMARY KEY,
    label TEXT NOT NULL CHECK (length(label) <= 60),
    scroll_position REAL NOT NULL CHECK (scroll_position >= 0),
    created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS search_history (
    search_id INTEGER PRIMARY KEY AUTOINCREMENT,
    query TEXT NOT NULL CHECK (length(query) <= 160),
    searched_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_search_recent ON search_history(searched_at DESC);

CREATE TABLE IF NOT EXISTS activity_daily (
    activity_date TEXT PRIMARY KEY,
    page_visits INTEGER NOT NULL DEFAULT 0 CHECK (page_visits >= 0),
    searches INTEGER NOT NULL DEFAULT 0 CHECK (searches >= 0),
    opened_cards INTEGER NOT NULL DEFAULT 0 CHECK (opened_cards >= 0)
);

CREATE TABLE IF NOT EXISTS glossary_terms (
    term TEXT PRIMARY KEY,
    definition TEXT NOT NULL
);

INSERT OR IGNORE INTO project_meta(key, value)
VALUES ('schema_version', '1'), ('project', 'TEST-CHATGPT');
