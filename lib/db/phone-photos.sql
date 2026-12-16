BEGIN;
CREATE TABLE IF NOT EXISTS public.phone_photos (
  filename text PRIMARY KEY,
  phone_id text NOT NULL REFERENCES public.phone_inventory(id) ON DELETE CASCADE,
  content bytea NOT NULL CHECK (octet_length(content) BETWEEN 1 AND 180000)
);
ALTER TABLE public.phone_photos ENABLE ROW LEVEL SECURITY;
COMMIT;
