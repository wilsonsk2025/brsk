ALTER TABLE `brands` ADD `shortDescription` varchar(512);--> statement-breakpoint
ALTER TABLE `brands` ADD `accentColor` varchar(16);--> statement-breakpoint
ALTER TABLE `brands` ADD `internalPageUrl` varchar(512);--> statement-breakpoint
ALTER TABLE `brands` ADD `catalogUrl` varchar(512);--> statement-breakpoint
ALTER TABLE `brands` ADD `lpEnabled` boolean DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE `brands` ADD `lpContent` text;--> statement-breakpoint
ALTER TABLE `downloads` ADD `requiresLead` boolean DEFAULT true NOT NULL;--> statement-breakpoint
ALTER TABLE `downloads` ADD `productId` int;--> statement-breakpoint
ALTER TABLE `leads` ADD `notes` text;--> statement-breakpoint
ALTER TABLE `leads` ADD `campaignMessage` text;--> statement-breakpoint
ALTER TABLE `leads` ADD `campaignSentAt` timestamp;--> statement-breakpoint
ALTER TABLE `products` ADD `price` varchar(64);--> statement-breakpoint
ALTER TABLE `products` ADD `priceHighlight` boolean DEFAULT false NOT NULL;