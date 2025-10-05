import { text,integer, pgTable } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
    id:integer().generatedAlwaysAsIdentity().primaryKey(),
    email:text().notNull().unique(),
    name:text(),
    username:text().notNull().unique(),
    password:text().notNull()
})