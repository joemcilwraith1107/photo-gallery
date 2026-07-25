import {
	boolean,
	date,
	integer,
	json,
	pgTable,
	text,
	varchar,
} from "drizzle-orm/pg-core";
import type { CustomMetadata } from "@/types";

export const images = pgTable("images", {
	id: varchar().primaryKey(),
	name: varchar().notNull(),
	createdAt: date("created_at").notNull(),
	updatedAt: date("updated_at").notNull(),
	tags: text().array().notNull(),
	customMetadata: json("custom_metadata").$type<CustomMetadata>().notNull(),
	active: boolean().notNull(),
	height: integer().notNull(),
	width: integer().notNull(),
	size: integer().notNull(),
});

export type TImagesSelect = typeof images.$inferSelect;
