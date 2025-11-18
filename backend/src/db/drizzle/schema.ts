import { pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core';

export const diaries = pgTable('diaries', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull(),
  title: text('title').notNull(),
  content: text('content').notNull(),
  mood: text('mood'),
  tags: text('tags').array(),
  visibility: text('visibility').default('private'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp('updated_at').defaultNow(),
});

export const themes = pgTable('themes', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').notNull(),
  name: text('name').notNull(),
  palette: text('palette').array(),
  background: text('background'),
  intensity: text('intensity').default('soft'),
  createdAt: timestamp('created_at').defaultNow(),
});

