CREATE TYPE "public"."job_status" AS ENUM('pending', 'in_progress', 'completed', 'cancelled', 'urgent');--> statement-breakpoint
CREATE TABLE "inventory" (
	"id" serial PRIMARY KEY NOT NULL,
	"item_name" text NOT NULL,
	"stock_level" integer NOT NULL,
	"low_stock_alert" integer DEFAULT 10,
	"price" numeric(10, 2)
);
--> statement-breakpoint
CREATE TABLE "jobs" (
	"id" serial PRIMARY KEY NOT NULL,
	"client_name" text NOT NULL,
	"service_type" text NOT NULL,
	"status" "job_status" DEFAULT 'pending',
	"address" text NOT NULL,
	"assigned_tech_id" integer,
	"scheduled_time" timestamp,
	"created_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "messages" (
	"id" serial PRIMARY KEY NOT NULL,
	"job_id" integer,
	"sender_role" text,
	"content" text NOT NULL,
	"sent_at" timestamp DEFAULT now()
);
--> statement-breakpoint
CREATE TABLE "revenue" (
	"id" serial PRIMARY KEY NOT NULL,
	"job_id" integer,
	"amount" numeric(10, 2) NOT NULL,
	"payment_status" text DEFAULT 'pending',
	"processed_at" timestamp DEFAULT now()
);
--> statement-breakpoint
ALTER TABLE "messages" ADD CONSTRAINT "messages_job_id_jobs_id_fk" FOREIGN KEY ("job_id") REFERENCES "public"."jobs"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "revenue" ADD CONSTRAINT "revenue_job_id_jobs_id_fk" FOREIGN KEY ("job_id") REFERENCES "public"."jobs"("id") ON DELETE no action ON UPDATE no action;