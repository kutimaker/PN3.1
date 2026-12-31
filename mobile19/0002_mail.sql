CREATE TABLE IF NOT EXISTS game_presence (
 player TEXT PRIMARY KEY, seen INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS game_gifts (
 id TEXT PRIMARY KEY, recipient TEXT NOT NULL, sender TEXT NOT NULL,
 payload TEXT NOT NULL, created INTEGER NOT NULL, claimed TEXT
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS inbox_player ON game_gifts(recipient,claimed,created);
