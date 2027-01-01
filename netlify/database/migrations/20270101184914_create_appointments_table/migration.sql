CREATE TABLE "appointments" (
	"id" serial PRIMARY KEY,
	"reference" text NOT NULL UNIQUE,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"name" text NOT NULL,
	"phone" text NOT NULL,
	"email" text DEFAULT '' NOT NULL,
	"service" text NOT NULL,
	"doctor" text NOT NULL,
	"preferred_date" text NOT NULL,
	"time_choice" text NOT NULL,
	"mode" text NOT NULL,
	"message" text DEFAULT '' NOT NULL,
	"status" text DEFAULT 'new' NOT NULL
);
--> statement-breakpoint
CREATE INDEX "idx_appointments_created_at" ON "appointments" ("created_at");--> statement-breakpoint
CREATE INDEX "idx_appointments_status" ON "appointments" ("status");