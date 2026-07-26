import {
	boolean,
	date,
	integer,
	json,
	pgTable,
	serial,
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

export const tags = pgTable("tags", {
	id: serial().primaryKey(),
	name: varchar().notNull(),
	sanitisedName: varchar().notNull(),
});

export type TImagesSelect = typeof images.$inferSelect;
export type TTags = typeof tags.$inferSelect;
