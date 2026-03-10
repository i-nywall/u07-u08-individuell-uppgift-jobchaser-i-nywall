import {
  pgTable,
  primaryKey,
  serial,
  text,
  timestamp,
  integer,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").unique().notNull(),
  password: text("password").notNull(),
  email: text("email").unique().notNull(),
  created_at: timestamp("created_at").notNull().defaultNow(),
  last_login: timestamp("last_login").notNull().defaultNow(),
});

// Not sure what exactly should go here
export const jobs = pgTable("jobs", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  user_id: integer("user_id")
    .notNull()
    .references(() => users.id),
  created_at: timestamp("created_at").notNull().defaultNow(),
});

export const usersJobs = pgTable(
  "users_jobs",
  {
    user_id: integer("user_id")
      .notNull()
      .references(() => users.id),
    job_id: integer("job_id")
      .notNull()
      .references(() => jobs.id),
  },
  (table) => [primaryKey({ columns: [table.user_id, table.job_id] })],
);
