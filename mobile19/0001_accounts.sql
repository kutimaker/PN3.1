CREATE TABLE IF NOT EXISTS game_accounts (
 id TEXT PRIMARY KEY, login TEXT NOT NULL UNIQUE, display TEXT NOT NULL,
 salt TEXT NOT NULL, verifier TEXT NOT NULL, created INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS game_sessions (
 ticket TEXT PRIMARY KEY, player TEXT NOT NULL, expires INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS session_expiry ON game_sessions(expires);
--> statement-breakpoint
CREATE TABLE IF NOT EXISTS game_limits (
 bucket TEXT PRIMARY KEY, attempts INTEGER NOT NULL, until_ms INTEGER NOT NULL
);
