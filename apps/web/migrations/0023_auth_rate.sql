-- Rate limits for sign-in, sign-up and password reset (lib/auth-guard.ts). One row per hashed key
-- (action + IP address, or action + email), never the IP or email itself. Rows expire within a day.
CREATE TABLE `auth_rate` (
	`key` text PRIMARY KEY NOT NULL,
	`n` integer NOT NULL,
	`resetAt` integer NOT NULL
);
