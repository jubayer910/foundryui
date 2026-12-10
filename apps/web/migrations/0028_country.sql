-- Country of each account (Cloudflare's cf-ipcountry at sign-up, or at the next sign-in for older accounts) and of
-- each sale (the buyer's country at checkout, or Creem's customer country). Read and written with raw SQL only
-- (lib/geo.ts), never through the Drizzle tables, so code on main keeps working before this is applied.
ALTER TABLE `user` ADD `country` text;
ALTER TABLE `purchase` ADD `country` text;
CREATE INDEX `user_country_idx` ON `user` (`country`);
