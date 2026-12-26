import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { relations } from "drizzle-orm";

// Master League entity
export const master_league = sqliteTable("master_league", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  patch_name: text("patch_name").notNull(),
  career_status: text("career_status").notNull(),
});

export const masterLeagueRelations = relations(master_league, ({ many }) => ({
  seasons: many(season),
  clubs: many(club),
  trophies: many(trophy),
}));

// Season table
export const season = sqliteTable("season", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  year: integer("year").notNull(),
  master_league_id: integer("master_league_id")
    .notNull()
    .references(() => master_league.id),
});

export const seasonRelations = relations(season, ({ one }) => ({
  master_league: one(master_league, {
    fields: [season.master_league_id],
    references: [master_league.id],
  }),
}));

// Club table
export const club = sqliteTable("club", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  shield_path: text("shield_path").notNull(),
  master_league_id: integer("master_league_id")
    .notNull()
    .references(() => master_league.id),
});

export const clubRelations = relations(club, ({ one }) => ({
  master_league: one(master_league, {
    fields: [club.master_league_id],
    references: [master_league.id],
  }),
}));

// Trophy table
export const trophy = sqliteTable("trophy", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  year: integer("year").notNull(),
  image_path: text("image_path").notNull(),
  master_league_id: integer("master_league_id")
    .notNull()
    .references(() => master_league.id),
});

export const trophyRelations = relations(trophy, ({ one }) => ({
  master_league: one(master_league, {
    fields: [trophy.master_league_id],
    references: [master_league.id],
  }),
}));
