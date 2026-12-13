CREATE TABLE `{prefix}sp_release_publishers` (
	`id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
	`publisherKey` VARCHAR(129) NOT NULL,
	`fingerprint` VARCHAR(129) NOT NULL,
	`product` VARCHAR(64) NOT NULL,
	`keyId` VARCHAR(64) NOT NULL,
	`publicKey` LONGTEXT NOT NULL,
	`status` VARCHAR(191) NOT NULL,
	`author` BIGINT,
	`createdAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`updatedAt` CHAR(24) DEFAULT '1970-01-01T00:00:00.000Z' NOT NULL,
	`deletedAt` CHAR(24),
	`deletedBy` BIGINT,
	`deletedGroup` VARCHAR(36),
	`_live` TINYINT(1) DEFAULT 1,
	PRIMARY KEY (`id`),
	UNIQUE KEY `publisherKey_unique` (`publisherKey`, `_live`),
	UNIQUE KEY `fingerprint_unique` (`fingerprint`, `_live`),
	KEY `deletedAt_idx` (`deletedAt`),
	KEY `product_queried` (`product`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_releases` ADD COLUMN `proof` LONGTEXT DEFAULT ('') NOT NULL;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_releases` ADD COLUMN `withdrawn` TINYINT(1) DEFAULT 0 NOT NULL;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_releases` ADD INDEX `withdrawn_queried` (`withdrawn`), ALGORITHM=INPLACE, LOCK=NONE;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_release_channels` ADD COLUMN `percent` BIGINT DEFAULT 100 NOT NULL;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_release_channels` ADD COLUMN `fallbackIds` LONGTEXT DEFAULT ('[]') NOT NULL;
--> statement-breakpoint
ALTER TABLE `{prefix}sp_release_channels` ADD COLUMN `minimumVersion` VARCHAR(128) DEFAULT '' NOT NULL;
