-- Shivam Lodge: MySQL 8 / MariaDB 10.4+ schema (works on most shared hosting).
-- Every table mirrors a collection in src/data/seed.js, so the React code does not change.
-- JSON field names are camelCase; columns here are snake_case: map them in your API.

CREATE TABLE room_categories (
  id           VARCHAR(40) PRIMARY KEY,
  slug         VARCHAR(80) NOT NULL UNIQUE,
  name         VARCHAR(120) NOT NULL,
  badge        VARCHAR(60),
  is_ac        TINYINT(1) NOT NULL DEFAULT 0,
  base_price   INT UNSIGNED NOT NULL,            -- INR per night
  size_sqft    SMALLINT UNSIGNED,
  bed_type     VARCHAR(40),
  max_guests   TINYINT UNSIGNED NOT NULL DEFAULT 2,
  view_text    VARCHAR(120),
  image_url    VARCHAR(500),
  gallery      JSON,
  amenities    JSON,
  short_desc   TEXT,
  is_active    TINYINT(1) NOT NULL DEFAULT 1,     -- inactive = hidden on website
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE rooms (
  id           VARCHAR(40) PRIMARY KEY,           -- same as room_number
  room_number  VARCHAR(20) NOT NULL UNIQUE,
  category_id  VARCHAR(40) NOT NULL,
  floor        VARCHAR(30),
  status       ENUM('Available','Maintenance') NOT NULL DEFAULT 'Available',
  is_active    TINYINT(1) NOT NULL DEFAULT 1,     -- inactive = removed from inventory
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES room_categories(id)
);

CREATE TABLE bookings (
  id           VARCHAR(20) PRIMARY KEY,           -- BK-1001
  guest_name   VARCHAR(120) NOT NULL,
  phone        VARCHAR(30) NOT NULL,
  email        VARCHAR(160),
  category_id  VARCHAR(40) NOT NULL,
  room_count   TINYINT UNSIGNED NOT NULL DEFAULT 1,
  check_in     DATE NOT NULL,
  check_out    DATE NOT NULL,                     -- check-out day is NOT a booked night
  status       ENUM('Confirmed','Checked-In','Checked-Out','Cancelled') NOT NULL DEFAULT 'Confirmed',
  enquiry_id   VARCHAR(20) NULL,
  notes        TEXT,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CHECK (check_out > check_in),
  INDEX idx_dates (check_in, check_out),
  FOREIGN KEY (category_id) REFERENCES room_categories(id)
);

CREATE TABLE enquiries (
  id            VARCHAR(20) PRIMARY KEY,          -- ENQ-1042
  name          VARCHAR(120) NOT NULL,
  phone         VARCHAR(30) NOT NULL,
  email         VARCHAR(160),
  check_in      DATE NULL,                        -- NULL = "Flexible" in the UI
  check_out     DATE NULL,
  guests        TINYINT UNSIGNED DEFAULT 2,
  room_category VARCHAR(120),
  status        ENUM('New','Contacted','Quoted','Confirmed') NOT NULL DEFAULT 'New',
  source        VARCHAR(80),
  notes         TEXT,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE offers (
  id            VARCHAR(40) PRIMARY KEY,
  title         VARCHAR(160) NOT NULL,
  code          VARCHAR(40) NULL,                 -- NULL/blank = applied automatically
  discount_type ENUM('percent','flat') NOT NULL,
  value         DECIMAL(10,2) NOT NULL,           -- % or INR per night
  valid_from    DATE NULL,
  valid_to      DATE NULL,
  min_nights    TINYINT UNSIGNED NOT NULL DEFAULT 1,
  is_active     TINYINT(1) NOT NULL DEFAULT 1,
  created_at    TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
CREATE TABLE offer_categories (                   -- no rows for an offer = applies to all categories
  offer_id     VARCHAR(40) NOT NULL,
  category_id  VARCHAR(40) NOT NULL,
  PRIMARY KEY (offer_id, category_id),
  FOREIGN KEY (offer_id) REFERENCES offers(id) ON DELETE CASCADE,
  FOREIGN KEY (category_id) REFERENCES room_categories(id) ON DELETE CASCADE
);

CREATE TABLE services (
  id           VARCHAR(40) PRIMARY KEY,
  name         VARCHAR(120) NOT NULL,
  description  VARCHAR(300),
  price        INT UNSIGNED NOT NULL,
  unit         VARCHAR(30) DEFAULT 'per night',
  is_active    TINYINT(1) NOT NULL DEFAULT 1,
  created_at   TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE site_settings (                      -- the editable website text: one row per field
  `key`  VARCHAR(60) PRIMARY KEY,                 -- brandName, heroTitle, phoneDigits, email, address ...
  value  TEXT
);

CREATE TABLE menu_categories (
  id          VARCHAR(40) PRIMARY KEY,
  name        VARCHAR(120) NOT NULL,
  description VARCHAR(300),
  sort_order  SMALLINT NOT NULL DEFAULT 1,
  is_active   TINYINT(1) NOT NULL DEFAULT 1
);
CREATE TABLE dishes (
  id          VARCHAR(40) PRIMARY KEY,
  category_id VARCHAR(40) NOT NULL,
  name        VARCHAR(160) NOT NULL,
  description TEXT,
  price       INT UNSIGNED NOT NULL,
  is_veg      TINYINT(1) NOT NULL DEFAULT 0,
  tag         VARCHAR(60),                        -- optional badge, e.g. Signature
  image_url   VARCHAR(500),                       -- store uploads as files, keep only the URL here
  sort_order  SMALLINT NOT NULL DEFAULT 1,
  is_active   TINYINT(1) NOT NULL DEFAULT 1,      -- off = "Unavailable"
  FOREIGN KEY (category_id) REFERENCES menu_categories(id)
);

CREATE TABLE attractions (                        -- "Discover" section
  id          VARCHAR(40) PRIMARY KEY,
  title       VARCHAR(160) NOT NULL,
  distance    VARCHAR(60),
  description TEXT,
  image_url   VARCHAR(500),
  map_url     VARCHAR(500),
  sort_order  SMALLINT NOT NULL DEFAULT 1,
  is_active   TINYINT(1) NOT NULL DEFAULT 1
);

CREATE TABLE gallery_items (
  id          VARCHAR(40) PRIMARY KEY,
  title       VARCHAR(160) NOT NULL,
  category    VARCHAR(80) NOT NULL,               -- filter buttons are built from these values
  location    VARCHAR(120),
  image_url   VARCHAR(500) NOT NULL,
  sort_order  SMALLINT NOT NULL DEFAULT 1,
  is_active   TINYINT(1) NOT NULL DEFAULT 1
);

CREATE TABLE feedback (                           -- guest reviews; website submissions start with is_active = 0
  id          VARCHAR(40) PRIMARY KEY,
  guest_name  VARCHAR(120) NOT NULL,
  location    VARCHAR(120),
  rating      TINYINT UNSIGNED NOT NULL,
  comment     TEXT NOT NULL,
  is_active   TINYINT(1) NOT NULL DEFAULT 0,      -- 1 = published on the website
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CHECK (rating BETWEEN 1 AND 5)
);

CREATE TABLE policies (                           -- footer links: privacy, terms, cancellation ...
  id          VARCHAR(40) PRIMARY KEY,
  title       VARCHAR(120) NOT NULL,
  body        TEXT NOT NULL,
  sort_order  SMALLINT NOT NULL DEFAULT 1,
  is_active   TINYINT(1) NOT NULL DEFAULT 1
);

-- Roles & permissions. permissions JSON looks like:
--   {"menu":{"read":true,"create":true,"update":true,"delete":false}, "rooms":{"read":true}, ...}
-- Area ids: overview, enquiries, bookings, rooms, offers, services, menu, discover, gallery,
--           feedback, settings, users, roles  (see src/lib/permissions.js)
-- The API MUST check these on every request. Hiding buttons in the React app is not security.
CREATE TABLE roles (
  id          VARCHAR(40) PRIMARY KEY,
  name        VARCHAR(80) NOT NULL UNIQUE,
  description VARCHAR(300),
  is_system   TINYINT(1) NOT NULL DEFAULT 0,      -- Owner: cannot be edited or deleted
  permissions JSON NOT NULL
);
CREATE TABLE users (                              -- replaces the demo logins in src/data/seedAccess.js
  id             VARCHAR(40) PRIMARY KEY,
  name           VARCHAR(120) NOT NULL,
  email          VARCHAR(160) NOT NULL UNIQUE,
  password_hash  VARCHAR(255) NOT NULL,           -- bcrypt / password_hash(), never plain text
  role_id        VARCHAR(40) NOT NULL,
  is_active      TINYINT(1) NOT NULL DEFAULT 1,   -- off = cannot sign in
  last_login_at  TIMESTAMP NULL,
  FOREIGN KEY (role_id) REFERENCES roles(id)
);

-- ---------------------------------------------------------------------------
-- LATER (create when you add the feature)
-- payments: id, booking_id FK, provider ('razorpay'), provider_ref, amount, status, paid_at
-- staff:    id, name, role, phone, shift, is_active
-- ---------------------------------------------------------------------------

-- Free rooms in one category for [:check_in, :check_out). Same rule as src/lib/availability.js
-- (the app takes the busiest NIGHT; this simple version sums overlaps, so use it as a quick check only).
-- SELECT
--   (SELECT COUNT(*) FROM rooms WHERE category_id = :cat AND is_active = 1 AND status = 'Available')
--   - COALESCE((SELECT SUM(room_count) FROM bookings
--               WHERE category_id = :cat AND status IN ('Confirmed','Checked-In')
--                 AND check_in < :check_out AND check_out > :check_in), 0) AS free_rooms;
