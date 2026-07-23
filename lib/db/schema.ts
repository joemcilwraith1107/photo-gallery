import {
	boolean,
	date,
	integer,
	json,
	pgTable,
	text,
	varchar,
} from "drizzle-orm/pg-core";

export const images = pgTable("images", {
	id: varchar().primaryKey(),
	name: varchar().notNull(),
	createdAt: date("created_at").notNull(),
	updatedAt: date("updated_at").notNull(),
	tags: text().array().notNull(),
	customMetadata: json("custom_metadata").notNull(),
	active: boolean().notNull(),
	height: integer().notNull(),
	width: integer().notNull(),
	size: integer().notNull(),
});
