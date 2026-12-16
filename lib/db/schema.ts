import { pgTable, serial, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core'

export const contactSubmissions = pgTable('contact_submissions', {
  id: serial('id').primaryKey(),
  name: varchar('name', { length: 120 }).notNull(),
  phone: varchar('phone', { length: 32 }),
  email: varchar('email', { length: 254 }),
  topic: varchar('topic', { length: 80 }).notNull(),
  message: text('message').notNull(),
  method: varchar('preferred_method', { length: 16 }),
  model: varchar('device_model', { length: 100 }),
  callbackTime: varchar('callback_time', { length: 48 }),
  source: varchar('source', { length: 64 }).notNull().default('/contact'),
  status: varchar('status', { length: 16, enum: ['new', 'contacted', 'resolved'] }).notNull().default('new'),
  requestId: uuid('request_id').unique('contact_request_id'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})
