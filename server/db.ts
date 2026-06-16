import { and, desc, eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  Brand,
  Download,
  Faq,
  InsertBrand,
  InsertDownload,
  InsertFaq,
  InsertLead,
  InsertProduct,
  InsertQuotation,
  InsertSiteContent,
  InsertUser,
  Lead,
  Product,
  Quotation,
  SiteContent,
  brands,
  downloads,
  faqs,
  leads,
  products,
  quotations,
  siteContent,
  users,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

// ─── Users ───────────────────────────────────────────────────────────────────

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = await getDb();
  if (!db) return;

  const values: InsertUser = { openId: user.openId };
  const updateSet: Record<string, unknown> = {};
  const textFields = ["name", "email", "loginMethod"] as const;
  type TextField = (typeof textFields)[number];
  const assignNullable = (field: TextField) => {
    const value = user[field];
    if (value === undefined) return;
    const normalized = value ?? null;
    values[field] = normalized;
    updateSet[field] = normalized;
  };
  textFields.forEach(assignNullable);
  if (user.lastSignedIn !== undefined) {
    values.lastSignedIn = user.lastSignedIn;
    updateSet.lastSignedIn = user.lastSignedIn;
  }
  if (user.role !== undefined) {
    values.role = user.role;
    updateSet.role = user.role;
  } else if (user.openId === ENV.ownerOpenId) {
    values.role = "admin";
    updateSet.role = "admin";
  }
  if (!values.lastSignedIn) values.lastSignedIn = new Date();
  if (Object.keys(updateSet).length === 0) updateSet.lastSignedIn = new Date();

  await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getUserByEmail(email: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getAllAdmins() {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(users).where(eq(users.role, "admin")).orderBy(users.createdAt);
}

export async function setUserRole(userId: number, role: "user" | "admin") {
  const db = await getDb();
  if (!db) return;
  await db.update(users).set({ role }).where(eq(users.id, userId));
}

// ─── Brands ──────────────────────────────────────────────────────────────────

export async function getAllBrands(): Promise<Brand[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(brands).where(eq(brands.active, true)).orderBy(brands.order);
}

export async function getAllBrandsAdmin(): Promise<Brand[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(brands).orderBy(brands.order);
}

export async function getBrandBySlug(slug: string): Promise<Brand | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(brands).where(eq(brands.slug, slug)).limit(1);
  return result[0];
}

export async function upsertBrand(data: InsertBrand): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.insert(brands).values(data).onDuplicateKeyUpdate({ set: data });
}

export async function updateBrand(id: number, data: Partial<InsertBrand>): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.update(brands).set(data).where(eq(brands.id, id));
}

export async function deleteBrand(id: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.delete(brands).where(eq(brands.id, id));
}

// ─── Products ─────────────────────────────────────────────────────────────────

export async function getAllProducts(): Promise<Product[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(products).where(eq(products.active, true)).orderBy(products.order);
}

export async function getAllProductsAdmin(): Promise<Product[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(products).orderBy(desc(products.createdAt));
}

export async function getProductsByBrand(brandId: number): Promise<Product[]> {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(products)
    .where(and(eq(products.brandId, brandId), eq(products.active, true)))
    .orderBy(products.order);
}

export async function getProductBySlug(slug: string): Promise<Product | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(products).where(eq(products.slug, slug)).limit(1);
  return result[0];
}

export async function getProductById(id: number): Promise<Product | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(products).where(eq(products.id, id)).limit(1);
  return result[0];
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const db = await getDb();
  if (!db) return [];
  return db
    .select()
    .from(products)
    .where(and(eq(products.featured, true), eq(products.active, true)))
    .orderBy(products.order)
    .limit(6);
}

export async function getFeaturedProductsWithBrand(): Promise<(Product & { brand: Brand | null })[]> {
  const db = await getDb();
  if (!db) return [];
  const rows = await db
    .select()
    .from(products)
    .leftJoin(brands, eq(products.brandId, brands.id))
    .where(and(eq(products.featured, true), eq(products.active, true)))
    .orderBy(products.order)
    .limit(8);
  return rows.map((r) => ({ ...r.products, brand: r.brands ?? null }));
}

export async function createProduct(data: InsertProduct): Promise<void> {
  const db = await getDb();
  if (!db) return;
  // Filtrar apenas os campos que existem no schema para evitar erros de colunas extras
  const allowed: InsertProduct = {
    slug: data.slug,
    brandId: data.brandId,
    name: data.name,
    shortDescription: data.shortDescription ?? undefined,
    description: data.description ?? undefined,
    category: data.category ?? undefined,
    condition: data.condition ?? "new",
    images: data.images ?? [],
    technicalSpecs: data.technicalSpecs ?? {},
    pdfUrl: data.pdfUrl ?? undefined,
    price: data.price ?? undefined,
    priceHighlight: data.priceHighlight ?? false,
    featured: data.featured ?? false,
    active: data.active ?? true,
    order: data.order ?? 0,
  };
  await db.insert(products).values(allowed);
}

export async function updateProduct(id: number, data: Partial<InsertProduct>): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.update(products).set(data).where(eq(products.id, id));
}

export async function deleteProduct(id: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.delete(products).where(eq(products.id, id));
}

// ─── Leads ────────────────────────────────────────────────────────────────────

export async function createLead(data: InsertLead): Promise<Lead | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  await db.insert(leads).values(data);
  const result = await db
    .select()
    .from(leads)
    .orderBy(desc(leads.createdAt))
    .limit(1);
  return result[0];
}

export async function getAllLeads(): Promise<Lead[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(leads).orderBy(desc(leads.createdAt));
}

export async function updateLeadStatus(
  id: number,
  status: "new" | "contacted" | "qualified" | "closed"
): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.update(leads).set({ status }).where(eq(leads.id, id));
}

export async function updateLead(id: number, data: Partial<InsertLead>): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.update(leads).set(data).where(eq(leads.id, id));
}

export async function deleteLead(id: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.delete(leads).where(eq(leads.id, id));
}

// ─── Site Content ─────────────────────────────────────────────────────────────

export async function getSiteContent(key: string): Promise<SiteContent | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(siteContent).where(eq(siteContent.key, key)).limit(1);
  return result[0];
}

export async function getAllSiteContent(): Promise<SiteContent[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(siteContent);
}

export async function upsertSiteContent(data: InsertSiteContent): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.insert(siteContent).values(data).onDuplicateKeyUpdate({ set: { value: data.value } });
}

// ─── Quotations ─────────────────────────────────────────────────────────────────────────────────
export async function createQuotation(data: InsertQuotation): Promise<{ id: number } | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.insert(quotations).values(data);
  return { id: Number(result[0].insertId) };
}

export async function getAllQuotations(): Promise<Quotation[]> {
  const db = await getDb();
  if (!db) return [];
  return db.select().from(quotations).orderBy(desc(quotations.createdAt));
}

export async function updateQuotationStatus(
  id: number,
  status: "new" | "contacted" | "closed"
): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.update(quotations).set({ status }).where(eq(quotations.id, id));
}

// ─── Downloads ─────────────────────────────────────────────────────────────────────────────────────────
export async function getAllDownloads(activeOnly = false): Promise<Download[]> {
  const db = await getDb();
  if (!db) return [];
  const query = db.select().from(downloads);
  if (activeOnly) {
    return query.where(eq(downloads.active, true)).orderBy(downloads.order, desc(downloads.createdAt));
  }
  return query.orderBy(downloads.order, desc(downloads.createdAt));
}
export async function createDownload(data: InsertDownload): Promise<{ id: number } | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.insert(downloads).values(data);
  return { id: Number(result[0].insertId) };
}
export async function updateDownload(id: number, data: Partial<InsertDownload>): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.update(downloads).set(data).where(eq(downloads.id, id));
}
export async function deleteDownload(id: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.delete(downloads).where(eq(downloads.id, id));
}
export async function incrementDownloadCount(id: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.execute(`UPDATE downloads SET downloadCount = downloadCount + 1 WHERE id = ${id}`);
}

// ─── FAQs ─────────────────────────────────────────────────────────────────────────────────────────────
export async function getAllFaqs(activeOnly = false): Promise<Faq[]> {
  const db = await getDb();
  if (!db) return [];
  const query = db.select().from(faqs);
  if (activeOnly) {
    return query.where(eq(faqs.active, true)).orderBy(faqs.order, faqs.category);
  }
  return query.orderBy(faqs.order, faqs.category);
}
export async function createFaq(data: InsertFaq): Promise<{ id: number } | undefined> {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.insert(faqs).values(data);
  return { id: Number(result[0].insertId) };
}
export async function updateFaq(id: number, data: Partial<InsertFaq>): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.update(faqs).set(data).where(eq(faqs.id, id));
}
export async function deleteFaq(id: number): Promise<void> {
  const db = await getDb();
  if (!db) return;
  await db.delete(faqs).where(eq(faqs.id, id));
}
