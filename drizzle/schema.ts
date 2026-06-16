import {
  boolean,
  int,
  json,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Marcas parceiras
export const brands = mysqlTable("brands", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 64 }).notNull().unique(),
  name: varchar("name", { length: 128 }).notNull(),
  description: text("description"),
  shortDescription: varchar("shortDescription", { length: 512 }),
  logoUrl: text("logoUrl"),
  accentColor: varchar("accentColor", { length: 16 }), // ex: #D32F2F
  websiteUrl: varchar("websiteUrl", { length: 512 }),
  internalPageUrl: varchar("internalPageUrl", { length: 512 }), // ex: /solucoes/paletrans
  catalogUrl: varchar("catalogUrl", { length: 512 }), // link externo do catálogo
  tagline: varchar("tagline", { length: 256 }),
  lpEnabled: boolean("lpEnabled").default(false).notNull(), // LP criada
  lpContent: text("lpContent"), // JSON com conteúdo da LP
  order: int("order").default(0),
  active: boolean("active").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Brand = typeof brands.$inferSelect;
export type InsertBrand = typeof brands.$inferInsert;

// Produtos do catálogo
export const products = mysqlTable("products", {
  id: int("id").autoincrement().primaryKey(),
  slug: varchar("slug", { length: 128 }).notNull().unique(),
  brandId: int("brandId").notNull(),
  name: varchar("name", { length: 256 }).notNull(),
  shortDescription: varchar("shortDescription", { length: 512 }),
  description: text("description"),
  category: varchar("category", { length: 64 }),
  condition: mysqlEnum("condition", ["new", "used"]).default("new").notNull(),
  images: json("images").$type<string[]>().default([]),
  technicalSpecs: json("technicalSpecs").$type<Record<string, string>>().default({}),
  pdfUrl: text("pdfUrl"),
  price: varchar("price", { length: 64 }), // ex: "R$ 45.000" ou "Sob consulta"
  priceHighlight: boolean("priceHighlight").default(false).notNull(), // exibir preço em destaque (usados)
  featured: boolean("featured").default(false).notNull(),
  active: boolean("active").default(true).notNull(),
  order: int("order").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;

// Leads / Contatos
export const leads = mysqlTable("leads", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 256 }).notNull(),
  email: varchar("email", { length: 320 }),
  phone: varchar("phone", { length: 32 }),
  company: varchar("company", { length: 256 }),
  message: text("message"),
  source: varchar("source", { length: 128 }).default("website"),
  productInterest: varchar("productInterest", { length: 256 }),
  notes: text("notes"), // anotações internas do CRM
  campaignMessage: text("campaignMessage"), // última mensagem de campanha enviada
  campaignSentAt: timestamp("campaignSentAt"), // data do último envio de campanha
  status: mysqlEnum("status", ["new", "contacted", "qualified", "closed"]).default("new").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Lead = typeof leads.$inferSelect;
export type InsertLead = typeof leads.$inferInsert;

// Conteúdos editáveis do site
export const siteContent = mysqlTable("site_content", {
  id: int("id").autoincrement().primaryKey(),
  key: varchar("key", { length: 128 }).notNull().unique(),
  value: text("value"),
  type: mysqlEnum("type", ["text", "number", "json", "html"]).default("text").notNull(),
  label: varchar("label", { length: 256 }),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type SiteContent = typeof siteContent.$inferSelect;
export type InsertSiteContent = typeof siteContent.$inferInsert;

// Cotações rápidas (formulario nas páginas de soluções)
export const quotations = mysqlTable("quotations", {
  id: int("id").autoincrement().primaryKey(),
  name: varchar("name", { length: 256 }).notNull(),
  company: varchar("company", { length: 256 }),
  phone: varchar("phone", { length: 32 }).notNull(),
  email: varchar("email", { length: 320 }),
  brand: varchar("brand", { length: 64 }).notNull(), // Paletrans | MiMA | A1 Lithium
  equipmentType: varchar("equipmentType", { length: 128 }), // tipo de equipamento de interesse
  message: text("message"),
  source: varchar("source", { length: 128 }).default("solucoes"), // página de origem
  status: mysqlEnum("status", ["new", "contacted", "closed"]).default("new").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Quotation = typeof quotations.$inferSelect;
export type InsertQuotation = typeof quotations.$inferInsert;

// Downloads / Materiais Técnicos
export const downloads = mysqlTable("downloads", {
  id: int("id").autoincrement().primaryKey(),
  title: varchar("title", { length: 256 }).notNull(),
  description: text("description"),
  category: varchar("category", { length: 64 }).notNull().default("catalogo"), // catalogo | manual | ficha_tecnica | certificado | outro
  brand: varchar("brand", { length: 128 }), // marca associada (opcional)
  fileUrl: text("fileUrl").notNull(), // URL do arquivo (S3 ou externo)
  fileSize: varchar("fileSize", { length: 32 }), // ex: "2.4 MB"
  fileType: varchar("fileType", { length: 32 }).default("pdf"), // pdf | doc | xls | zip
  active: boolean("active").default(true).notNull(),
  order: int("order").default(0),
  downloadCount: int("downloadCount").default(0).notNull(),
  requiresLead: boolean("requiresLead").default(true).notNull(), // exige gate de lead para baixar
  productId: int("productId"), // se veio de um data sheet de produto
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Download = typeof downloads.$inferSelect;
export type InsertDownload = typeof downloads.$inferInsert;

// FAQ - Perguntas Frequentes
export const faqs = mysqlTable("faqs", {
  id: int("id").autoincrement().primaryKey(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  category: varchar("category", { length: 64 }).default("geral"), // geral | locacao | manutencao | produtos | financeiro
  order: int("order").default(0),
  active: boolean("active").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Faq = typeof faqs.$inferSelect;
export type InsertFaq = typeof faqs.$inferInsert;
