CREATE TABLE `club` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`shield_path` text NOT NULL,
	`master_league_id` integer NOT NULL,
	FOREIGN KEY (`master_league_id`) REFERENCES `master_league`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `master_league` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`patch_name` text NOT NULL,
	`career_status` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `season` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`year` integer NOT NULL,
	`master_league_id` integer NOT NULL,
	FOREIGN KEY (`master_league_id`) REFERENCES `master_league`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `trophy` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`name` text NOT NULL,
	`year` integer NOT NULL,
	`image_path` text NOT NULL,
	`master_league_id` integer NOT NULL,
	FOREIGN KEY (`master_league_id`) REFERENCES `master_league`(`id`) ON UPDATE no action ON DELETE no action
);
