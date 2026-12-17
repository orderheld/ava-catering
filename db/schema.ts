import { boolean, date, index, integer, jsonb, pgTable, serial, text, timestamp, varchar } from 'drizzle-orm/pg-core'
import type { OfferPosition, OfferStatus } from '../lib/offer'
import { pushCategories, type PushCategory } from '../lib/push-shared'

export const inquiryStatuses = ['neu', 'in_bearbeitung', 'offeriert', 'bestaetigt', 'erledigt', 'abgesagt', 'spam'] as const
export type InquiryStatus = (typeof inquiryStatuses)[number]

export const inquiries = pgTable('inquiries', {
  id: serial('id').primaryKey(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  kind: varchar('kind', { length: 20 }).default('anfrage').notNull(), // anfrage | kontakt
  status: varchar('status', { length: 20 }).$type<InquiryStatus>().default('neu').notNull(),
  eventType: text('event_type'),
  offerings: jsonb('offerings').$type<string[]>().default([]).notNull(),
  themes: jsonb('themes').$type<string[]>().default([]).notNull(),
  dietary: jsonb('dietary').$type<string[]>().default([]).notNull(),
  eventDate: date('event_date'),
  eventTime: text('event_time'),
  guests: integer('guests'),
  location: text('location'),
  service: text('service'),
  budget: text('budget'),
  name: text('name').notNull(),
  company: text('company'),
  email: text('email').notNull(),
  phone: text('phone'),
  message: text('message'),
  internalNotes: text('internal_notes'),
  offerAmount: text('offer_amount'),
  ipHash: varchar('ip_hash', { length: 64 }),
  /** Herkunft des Besuchs, automatisch erkannt (z.B. «Google-Suche · Einstieg /catering/reiden») */
  source: text('source'),
  /** Antwort auf «Wie sind Sie auf uns aufmerksam geworden?» */
  heardFrom: varchar('heard_from', { length: 60 }),
}, (t) => [
  index('inquiries_status_idx').on(t.status),
  index('inquiries_created_at_idx').on(t.createdAt),
  index('inquiries_event_date_idx').on(t.eventDate),
  index('inquiries_ip_hash_idx').on(t.ipHash, t.createdAt),
])

export const inquiryLog = pgTable('inquiry_log', {
  id: serial('id').primaryKey(),
  inquiryId: integer('inquiry_id')
    .references(() => inquiries.id, { onDelete: 'cascade' })
    .notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  type: varchar('type', { length: 20 }).notNull(), // mail | status | note
  subject: text('subject'),
  body: text('body'),
}, (t) => [index('inquiry_log_inquiry_idx').on(t.inquiryId)])

export const categories = pgTable('categories', {
  id: serial('id').primaryKey(),
  slug: varchar('slug', { length: 60 }).unique().notNull(),
  title: text('title').notNull(),
  subtitle: text('subtitle'),
  description: text('description'),
  image: text('image'),
  sort: integer('sort').default(0).notNull(),
  visible: boolean('visible').default(true).notNull(),
})

export const menuItems = pgTable('menu_items', {
  id: serial('id').primaryKey(),
  categoryId: integer('category_id')
    .references(() => categories.id, { onDelete: 'cascade' })
    .notNull(),
  name: text('name').notNull(),
  description: text('description'),
  tags: jsonb('tags').$type<string[]>().default([]).notNull(),
  sort: integer('sort').default(0).notNull(),
  visible: boolean('visible').default(true).notNull(),
}, (t) => [index('menu_items_category_idx').on(t.categoryId)])

export const themes = pgTable('themes', {
  id: serial('id').primaryKey(),
  title: text('title').notNull(),
  description: text('description'),
  image: text('image'),
  sort: integer('sort').default(0).notNull(),
  visible: boolean('visible').default(true).notNull(),
})

export const gallery = pgTable('gallery', {
  id: serial('id').primaryKey(),
  src: text('src').notNull(),
  alt: text('alt').default('').notNull(),
  sort: integer('sort').default(0).notNull(),
  visible: boolean('visible').default(true).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
})

export const settings = pgTable('settings', {
  key: varchar('key', { length: 60 }).primaryKey(),
  value: jsonb('value').notNull(),
})

export const blockedDates = pgTable('blocked_dates', {
  day: date('day').primaryKey(),
  note: text('note'),
})

// Offerten an Kundinnen und Kunden. Kundendaten und Anlass werden kopiert, damit die Offerte unverändert bleibt,
// auch wenn die Anfrage später geändert oder gelöscht wird (Grundlage für spätere Rechnungen).
export const offers = pgTable('offers', {
  id: serial('id').primaryKey(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  inquiryId: integer('inquiry_id').references(() => inquiries.id, { onDelete: 'set null' }),
  status: varchar('status', { length: 20 }).$type<OfferStatus>().default('entwurf').notNull(),
  /** Geheimer Teil des Kunden-Links /offerte/<token> */
  token: varchar('token', { length: 48 }).unique().notNull(),
  name: text('name').notNull(),
  company: text('company'),
  email: text('email'),
  phone: text('phone'),
  address: text('address'),
  eventType: text('event_type'),
  eventDate: date('event_date'),
  eventTime: text('event_time'),
  guests: integer('guests'),
  location: text('location'),
  intro: text('intro'),
  positions: jsonb('positions').$type<OfferPosition[]>().default([]).notNull(),
  notes: text('notes'),
  validUntil: date('valid_until'),
  totalCents: integer('total_cents').default(0).notNull(),
  sentAt: timestamp('sent_at', { withTimezone: true }),
  viewedAt: timestamp('viewed_at', { withTimezone: true }),
  acceptedAt: timestamp('accepted_at', { withTimezone: true }),
  customerNote: text('customer_note'),
}, (t) => [
  index('offers_inquiry_idx').on(t.inquiryId),
  index('offers_status_idx').on(t.status),
  index('offers_created_at_idx').on(t.createdAt),
])

// Push-Benachrichtigungen fürs Admin-Panel: ein Eintrag pro Gerät/Browser.
// Wird bei Bedarf automatisch angelegt (lib/push.ts), `npm run db:push` ist nicht nötig.
export const pushSubscriptions = pgTable('push_subscriptions', {
  id: serial('id').primaryKey(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  endpoint: text('endpoint').unique().notNull(),
  p256dh: text('p256dh').notNull(),
  auth: text('auth').notNull(),
  device: text('device'),
  categories: jsonb('categories').$type<PushCategory[]>().default([...pushCategories]).notNull(),
})

// Verlauf aller Änderungen an Website-Inhalten und Anfragen – damit sich jede Änderung rückgängig machen lässt.
export const contentHistory = pgTable('content_history', {
  id: serial('id').primaryKey(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  entity: varchar('entity', { length: 20 }).notNull(), // category | item | theme | gallery | settings | inquiry
  entityId: text('entity_id').notNull(),
  action: varchar('action', { length: 10 }).notNull(), // create | update | delete
  label: text('label').notNull(),
  before: jsonb('before'),
  after: jsonb('after'),
  undoneAt: timestamp('undone_at', { withTimezone: true }),
}, (t) => [index('content_history_created_idx').on(t.createdAt)])
