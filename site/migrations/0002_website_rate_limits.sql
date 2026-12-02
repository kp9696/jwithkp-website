CREATE TABLE IF NOT EXISTS jwithkp_website_rate_limits (
  key       TEXT PRIMARY KEY,
  count     INTEGER NOT NULL,
  reset_at  INTEGER NOT NULL
);
