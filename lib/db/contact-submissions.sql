-- Run before deploying the updated forms. Safe to reapply to the original schema.
BEGIN;
CREATE TABLE IF NOT EXISTS contact_submissions (
  id serial PRIMARY KEY,
  name varchar(120) NOT NULL,
  phone varchar(32),
  email varchar(254),
  topic varchar(80) NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE contact_submissions
  ALTER COLUMN phone DROP NOT NULL,
  ALTER COLUMN email DROP NOT NULL,
  ADD COLUMN IF NOT EXISTS preferred_method varchar(16),
  ADD COLUMN IF NOT EXISTS device_model varchar(100),
  ADD COLUMN IF NOT EXISTS callback_time varchar(48),
  ADD COLUMN IF NOT EXISTS source varchar(64) NOT NULL DEFAULT '/contact',
  ADD COLUMN IF NOT EXISTS status varchar(16) NOT NULL DEFAULT 'new',
  ADD COLUMN IF NOT EXISTS request_id uuid;
CREATE UNIQUE INDEX IF NOT EXISTS contact_request_id ON contact_submissions (request_id);
CREATE INDEX IF NOT EXISTS contact_recent_phone ON contact_submissions (phone, created_at);
CREATE INDEX IF NOT EXISTS contact_recent_email ON contact_submissions (email, created_at);
-- Only the trusted server connection should access customer details.
ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;
COMMIT;
