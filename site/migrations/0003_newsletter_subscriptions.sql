CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
  email         TEXT PRIMARY KEY,
  subscribed_at INTEGER NOT NULL,
  ip_hash       TEXT NOT NULL,
  status        TEXT NOT NULL DEFAULT 'active'
);
