CREATE TABLE IF NOT EXISTS ashmoon_slots (
    owner TEXT NOT NULL,
    slot TEXT NOT NULL,
    rev INTEGER NOT NULL,
    updated INTEGER NOT NULL,
    content TEXT NOT NULL,
    PRIMARY KEY (owner,slot)
);
