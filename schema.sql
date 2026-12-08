-- ============================================================
--  Журнал рассады — схема БД
--  Применять целиком: psql "$DATABASE_URL" -f schema.sql
--  Скрипт идемпотентный: повторный запуск безопасен.
-- ============================================================

-- ---------- Пользователи ----------
CREATE TABLE IF NOT EXISTS users (
    id            SERIAL PRIMARY KEY,
    email         TEXT UNIQUE,
    password_hash TEXT,
    is_anonymous  BOOLEAN NOT NULL DEFAULT true,
    created_at    TIMESTAMP DEFAULT now(),
    last_seen_at  TIMESTAMP DEFAULT now(),
    season_start  TIMESTAMPTZ
);

-- ---------- Зоны ----------
CREATE TABLE IF NOT EXISTS zones (
    id               SERIAL PRIMARY KEY,
    user_id          INTEGER DEFAULT 1,
    name             TEXT NOT NULL,
    type             TEXT NOT NULL,
    canvas_width     INTEGER DEFAULT 1200,
    canvas_height    INTEGER DEFAULT 800,
    px_per_cm        INTEGER DEFAULT 20,
    background_color TEXT DEFAULT '#faf6ef',
    grid_size        INTEGER DEFAULT 20,
    sort_order       INTEGER DEFAULT 0,
    created_at       TIMESTAMP DEFAULT now(),
    width_cm         INTEGER,
    depth_cm         INTEGER,
    shelf_count      INTEGER,
    is_demo          BOOLEAN DEFAULT false
);

-- ---------- Полки внутри зоны ----------
CREATE TABLE IF NOT EXISTS zone_shelves (
    id         SERIAL PRIMARY KEY,
    zone_id    INTEGER NOT NULL REFERENCES zones(id) ON DELETE CASCADE,
    name       TEXT NOT NULL,
    y          INTEGER NOT NULL,
    height     INTEGER DEFAULT 200,
    color      TEXT DEFAULT '#f5f0e6',
    sort_order INTEGER DEFAULT 0
);

-- ---------- Контейнеры ----------
CREATE TABLE IF NOT EXISTS containers (
    id         SERIAL PRIMARY KEY,
    user_id    INTEGER NOT NULL DEFAULT 1,
    zone_id    INTEGER REFERENCES zones(id) ON DELETE CASCADE,
    name       TEXT NOT NULL,
    type       TEXT DEFAULT 'pot',
    x          INTEGER DEFAULT 0,
    y          INTEGER DEFAULT 0,
    width      INTEGER DEFAULT 80,
    height     INTEGER DEFAULT 40,
    cols       INTEGER,
    rows       INTEGER,
    created_at TIMESTAMP DEFAULT now(),
    updated_at TIMESTAMP DEFAULT now()
);

-- ---------- Партии (посевы) ----------
CREATE TABLE IF NOT EXISTS batches (
    id              SERIAL PRIMARY KEY,
    user_id         INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    container_id    INTEGER REFERENCES containers(id) ON DELETE SET NULL,
    parent_batch_id INTEGER REFERENCES batches(id) ON DELETE SET NULL,
    species         TEXT NOT NULL,
    variety         TEXT,
    sowing_date     DATE NOT NULL,
    seeds_count     INTEGER NOT NULL,
    notes           TEXT,
    is_demo         BOOLEAN DEFAULT false,
    created_at      TIMESTAMP DEFAULT now()
);

-- ---------- Растения ----------
CREATE TABLE IF NOT EXISTS plants (
    id             SERIAL PRIMARY KEY,
    user_id        INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    batch_id       INTEGER NOT NULL REFERENCES batches(id) ON DELETE CASCADE,
    container_id   INTEGER REFERENCES containers(id) ON DELETE SET NULL,
    cell_index     INTEGER,
    number         INTEGER NOT NULL,
    display_number INTEGER,
    status         TEXT NOT NULL DEFAULT 'sown',
    notes          TEXT,
    created_at     TIMESTAMP DEFAULT now(),
    updated_at     TIMESTAMP DEFAULT now()
);

-- ---------- Журнал событий растения ----------
CREATE TABLE IF NOT EXISTS plant_events (
    id                SERIAL PRIMARY KEY,
    user_id           INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    plant_id          INTEGER NOT NULL REFERENCES plants(id) ON DELETE CASCADE,
    event_type        TEXT NOT NULL,
    event_date        DATE NOT NULL,
    from_container_id INTEGER REFERENCES containers(id) ON DELETE SET NULL,
    from_cell_index   INTEGER,
    to_container_id   INTEGER REFERENCES containers(id) ON DELETE SET NULL,
    to_cell_index     INTEGER,
    from_status       TEXT,
    to_status         TEXT,
    notes             TEXT,
    created_at        TIMESTAMP DEFAULT now()
);

-- ---------- Сообщения AI-советника ----------
CREATE TABLE IF NOT EXISTS ai_messages (
    id         SERIAL PRIMARY KEY,
    user_id    INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    role       TEXT NOT NULL CHECK (role IN ('user', 'assistant')),
    content    TEXT NOT NULL,
    kind       TEXT NOT NULL DEFAULT 'ask' CHECK (kind IN ('analyze', 'ask')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ============================================================
--  Индексы
-- ============================================================

CREATE INDEX IF NOT EXISTS idx_zones_user        ON zones (user_id);
CREATE INDEX IF NOT EXISTS idx_zones_is_demo     ON zones (user_id, is_demo) WHERE is_demo = true;

CREATE INDEX IF NOT EXISTS idx_zone_shelves_zone ON zone_shelves (zone_id);

CREATE INDEX IF NOT EXISTS idx_containers_user   ON containers (user_id);
CREATE INDEX IF NOT EXISTS idx_containers_zone   ON containers (zone_id);

CREATE INDEX IF NOT EXISTS idx_batches_user      ON batches (user_id);
CREATE INDEX IF NOT EXISTS idx_batches_container ON batches (container_id);
CREATE INDEX IF NOT EXISTS idx_batches_is_demo   ON batches (user_id, is_demo) WHERE is_demo = true;

CREATE INDEX IF NOT EXISTS idx_plants_user       ON plants (user_id);
CREATE INDEX IF NOT EXISTS idx_plants_batch      ON plants (batch_id);
CREATE INDEX IF NOT EXISTS idx_plants_container  ON plants (container_id);
CREATE UNIQUE INDEX IF NOT EXISTS idx_plants_user_display_number
    ON plants (user_id, display_number);

CREATE INDEX IF NOT EXISTS idx_events_plant      ON plant_events (plant_id);
CREATE INDEX IF NOT EXISTS idx_plant_events_user ON plant_events (user_id);

CREATE INDEX IF NOT EXISTS idx_ai_messages_user_created
    ON ai_messages (user_id, created_at DESC);
