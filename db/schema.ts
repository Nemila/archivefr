import { sql } from "drizzle-orm";
import { pgEnum, pgTable, primaryKey, uniqueIndex } from "drizzle-orm/pg-core";

const mediaTypeArr = ["TV", "MOVIE"] as const;
export const mediaType = pgEnum("media_type", mediaTypeArr);

const hostArr = ["MEGA", "DRIVE"] as const;
export const host = pgEnum("host", hostArr);

export const mediaTable = pgTable(
  "media",
  (t) => ({
    id: t.integer("id").primaryKey().generatedByDefaultAsIdentity(),
    tmdbId: t.integer("tmdb_id").notNull(),
    mediaType: mediaType("media_type").notNull(),
    title: t.varchar("title").notNull(),
    seasonNumber: t.integer("season_number"),
    episodeNumber: t.integer("episode_number"),
    posterPath: t.varchar("poster_path"),
    createdAt: t.timestamp("created_at").defaultNow().notNull(),
    updatedAt: t
      .timestamp("updated_at")
      .$onUpdate(() => new Date())
      .notNull(),
  }),
  (t) => [uniqueIndex("tmdb_unique_index").on([t.mediaType, t.tmdbId])],
);

export const linksTable = pgTable("links", (t) => ({
  id: t.integer("id").primaryKey().generatedByDefaultAsIdentity(),
  link: t.varchar("link").unique().notNull(),
  host: host("host").notNull(),
  label: t.varchar("label"),
  quality: t.varchar("quality").notNull(),
  subtitles: t.varchar("subtitles").array(),
  languages: t.varchar("languages").array(),
  ripper: t.varchar("ripper"),
  uploader: t.varchar("uploader"),
  createdAt: t.timestamp("created_at").defaultNow().notNull(),
  updatedAt: t
    .timestamp("updated_at")
    .$onUpdate(() => new Date())
    .notNull(),
}));

export const mediaToLinks = pgTable(
  "media_to_links",
  (t) => ({
    mediaId: t.integer("media_id").notNull(),
    linkId: t.integer("link_id").notNull(),
    createdAt: t.timestamp("created_at").defaultNow().notNull(),
  }),
  (t) => [primaryKey({ columns: [t.mediaId, t.linkId] })],
);