import { boolean, integer, pgTable, serial, text } from "drizzle-orm/pg-core";

export const automationsTable = pgTable("automations", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  trigger: text("trigger").notNull(),
  action: text("action").notNull(),
  active: boolean("active").notNull().default(true),
  runs: integer("runs").notNull().default(0),
});

export type Automation = typeof automationsTable.$inferSelect;