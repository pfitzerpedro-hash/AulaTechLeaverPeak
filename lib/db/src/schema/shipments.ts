import { createInsertSchema } from "drizzle-zod";
import { integer, numeric, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";
import { z } from "zod/v4";

export const shipmentsTable = pgTable("shipments", {
  id: serial("id").primaryKey(),
  reference: text("reference").notNull(),
  supplier: text("supplier").notNull(),
  origin: text("origin").notNull(),
  destination: text("destination").notNull(),
  mode: text("mode").notNull(),
  eta: text("eta").notNull(),
  status: text("status").notNull().default("in_transit"),
  progress: integer("progress").notNull().default(0),
  risk: text("risk").notNull().default("low"),
  ncm: text("ncm").notNull(),
  value: numeric("value", { precision: 14, scale: 2 }).notNull(),
  lastEvent: text("last_event").notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertShipmentSchema = createInsertSchema(shipmentsTable).omit({
  id: true,
  updatedAt: true,
});
export type InsertShipment = z.infer<typeof insertShipmentSchema>;
export type Shipment = typeof shipmentsTable.$inferSelect;