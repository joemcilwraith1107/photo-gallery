-- Current sql file was generated after introspecting the database
-- If you want to run this migration please uncomment this code before executing migrations
/*
CREATE TABLE "images" (
	"id" varchar PRIMARY KEY,
	"name" varchar NOT NULL,
	"created_at" date NOT NULL,
	"updated_at" date NOT NULL,
	"tags" text[] NOT NULL,
	"custom_metadata" json NOT NULL,
	"active" boolean NOT NULL,
	"height" integer NOT NULL,
	"width" integer NOT NULL,
	"size" integer NOT NULL
);

*/