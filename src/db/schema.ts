import { pgTable, serial, text, integer, timestamp, decimal, pgEnum } from "drizzle-orm/pg-core";

export const jobStatusEnum = pgEnum('job_status', ['pending', 'in_progress', 'completed', 'cancelled', 'urgent']);

// 1. JOBS TABLE
export const jobs = pgTable('jobs', {
  id: serial('id').primaryKey(),
  clientName: text('client_name').notNull(),
  // CRITICAL: Added for WhatsApp integration
  clientPhone: text('client_phone').notNull(), 
  serviceType: text('service_type').notNull(),
  status: jobStatusEnum('status').default('pending'),
  address: text('address').notNull(),
  assignedTechId: integer('assigned_tech_id'),
  scheduledTime: timestamp('scheduled_time'),
  createdAt: timestamp('created_at').defaultNow(),
});

// 2. INVENTORY TABLE
export const inventory = pgTable("inventory", {
  id: serial("id").primaryKey(),
  itemName: text("item_name").notNull(),
  price: decimal("price", { precision: 10, scale: 2 }).notNull().default("0.00"), // Selling Price
  stockLevel: integer("stock_level").notNull().default(0),
  lowStockAlert: integer("low_stock_alert").default(5),
});

// 3. MESSAGES TABLE
export const messages = pgTable('messages', {
  id: serial('id').primaryKey(),
  jobId: integer('job_id').references(() => jobs.id),
  senderRole: text('sender_role'), // 'admin' or 'client'
  content: text('content').notNull(),
  sentAt: timestamp('sent_at').defaultNow(),
});

// 4. REVENUE TABLE
export const revenue = pgTable('revenue', {
  id: serial('id').primaryKey(),
  jobId: integer('job_id').references(() => jobs.id),
  amount: decimal('amount', { precision: 10, scale: 2 }).notNull(),
  paymentStatus: text('payment_status').default('pending'), 
  processedAt: timestamp('processed_at').defaultNow(),
});