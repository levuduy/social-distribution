CREATE TABLE IF NOT EXISTS distributed_posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    article_url TEXT,
    platform TEXT,
    status TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);