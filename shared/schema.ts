import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// 1. Leads Table (Jo aapki routes file ko chahiye)
export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email"),
  phone: text("phone"),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertLeadSchema = createInsertSchema(leads);
export type Lead = typeof leads.$inferSelect;
export type InsertLead = z.infer<typeof insertLeadSchema>;


// 2. Prawali Orders Table
export const orders = pgTable("orders", {
  id: serial("id").primaryKey(), // Typo 'primarysKey' fixed here
  customerName: text("customer_name").notNull(),
  address: text("address").notNull(),
  phoneNumber: text("phone_number").notNull(),
  productName: text("product_name").notNull(), 
  quantity: integer("quantity").notNull().default(1),
  status: text("status").notNull().default("Pending"), 
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertOrderSchema = createInsertSchema(orders);
export type Order = typeof orders.$inferSelect;
export type InsertOrder = z.infer<typeof insertOrderSchema>;