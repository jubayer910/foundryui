-- MCP OAuth (lib/oauth.ts, apps/mcp/src/index.ts): an agent signs in through the browser instead of an API key.
-- oauth_client: apps that registered themselves (RFC 7591 dynamic client registration). Public clients, no secret.
-- oauth_grant:  one row per approval = one "connected agent" in Account. Revoking deletes it and its tokens.
-- oauth_code:   one-time authorization codes (PKCE S256), 10 minutes. Only the SHA-256 of a code is stored.
-- oauth_token:  access (24 h) and refresh (90 days, rotated on use) tokens. Only their SHA-256 is stored.
CREATE TABLE `oauth_client` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`redirectUris` text NOT NULL,
	`createdAt` integer NOT NULL
);
CREATE TABLE `oauth_grant` (
	`id` text PRIMARY KEY NOT NULL,
	`userId` text NOT NULL REFERENCES `user`(`id`) ON DELETE CASCADE,
	`clientId` text NOT NULL REFERENCES `oauth_client`(`id`) ON DELETE CASCADE,
	`clientName` text NOT NULL,
	`createdAt` integer NOT NULL,
	`lastUsedAt` integer
);
CREATE INDEX `oauth_grant_user` ON `oauth_grant` (`userId`);
CREATE TABLE `oauth_code` (
	`hash` text PRIMARY KEY NOT NULL,
	`grantId` text NOT NULL REFERENCES `oauth_grant`(`id`) ON DELETE CASCADE,
	`redirectUri` text NOT NULL,
	`challenge` text NOT NULL,
	`resource` text,
	`expiresAt` integer NOT NULL
);
CREATE TABLE `oauth_token` (
	`hash` text PRIMARY KEY NOT NULL,
	`grantId` text NOT NULL REFERENCES `oauth_grant`(`id`) ON DELETE CASCADE,
	`kind` text NOT NULL,
	`resource` text,
	`expiresAt` integer NOT NULL
);
CREATE INDEX `oauth_token_grant` ON `oauth_token` (`grantId`);
