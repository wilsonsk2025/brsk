CREATE TABLE `quotations` (
	`id` int AUTO_INCREMENT NOT NULL,
	`name` varchar(256) NOT NULL,
	`company` varchar(256),
	`phone` varchar(32) NOT NULL,
	`email` varchar(320),
	`brand` varchar(64) NOT NULL,
	`equipmentType` varchar(128),
	`message` text,
	`source` varchar(128) DEFAULT 'solucoes',
	`status` enum('new','contacted','closed') NOT NULL DEFAULT 'new',
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `quotations_id` PRIMARY KEY(`id`)
);
