ALTER TABLE `contact_enquiries` ADD `budget_kind` text;--> statement-breakpoint
ALTER TABLE `contact_enquiries` ADD `campaign_status` text;--> statement-breakpoint
ALTER TABLE `contact_enquiries` ADD `attribution` text;--> statement-breakpoint
ALTER TABLE `contact_enquiries` ADD `lead_stage` text DEFAULT 'new' NOT NULL;--> statement-breakpoint
ALTER TABLE `contact_enquiries` ADD `market` text;--> statement-breakpoint
ALTER TABLE `contact_enquiries` ADD `quote_pence` integer;--> statement-breakpoint
ALTER TABLE `contact_enquiries` ADD `won_pence` integer;