-- Run once in the shop PostgreSQL database, then set PHONE_INVENTORY=postgres
-- and DATABASE_URL in the server environment. Restart the app after configuring.
-- Use one stable, unique id per handset. Store public photo paths under /images/.
-- Keep customer records, serial numbers and IMEI values out of these public fields.
CREATE TABLE IF NOT EXISTS phone_inventory (
  id text PRIMARY KEY CHECK (id ~ '^phone-[a-z0-9-]+$'),
  brand text NOT NULL, model text NOT NULL,
  storage integer NOT NULL CHECK (storage > 0),
  ram integer NOT NULL CHECK (ram > 0),
  condition text NOT NULL CHECK (condition IN ('Mint','Excellent','Good','Fair')),
  battery_health integer CHECK (battery_health BETWEEN 0 AND 100),
  price integer CHECK (price > 0),
  status text NOT NULL CHECK (status IN ('Available','Sold')),
  images text[] NOT NULL DEFAULT '{}',
  colour text, wear text, history text, included text, documents text, warranty text, inspection text,
  published boolean NOT NULL DEFAULT false
);

-- The server reads published listings. Keep drafts private through the Data API.
ALTER TABLE phone_inventory ENABLE ROW LEVEL SECURITY;

-- Example workflow, replace the values before use. Prices are whole rupees.
-- INSERT INTO phone_inventory (id,brand,model,storage,ram,condition,status,price,images)
-- VALUES ('phone-001','Apple','iPhone 13',128,4,'Good','Available',27900,ARRAY['/images/001-front.webp','/images/001-back.webp']);
-- UPDATE phone_inventory SET published=true WHERE id='phone-001';
-- UPDATE phone_inventory SET status='Sold' WHERE id='phone-001';
-- UPDATE phone_inventory SET published=false WHERE id='phone-001';
