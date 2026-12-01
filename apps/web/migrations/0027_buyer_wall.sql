-- Lifetime buyers who chose to be shown on the site (Account → "Show me as a Lifetime buyer", and the thank-you
-- banner after checkout). Only people who ticked the box are here; unticking deletes the row. `hidden` lets the
-- owner take someone off the site from admin → Wall of love without touching their choice.
CREATE TABLE `buyer_wall` (
	`userId` text PRIMARY KEY NOT NULL REFERENCES `user`(`id`) ON DELETE CASCADE,
	`name` text NOT NULL,
	`role` text,
	`image` text,
	`hidden` integer NOT NULL DEFAULT 0,
	`createdAt` integer NOT NULL
);
