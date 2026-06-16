import { TRPCError } from "@trpc/server";
import sharp from "sharp";
import { z } from "zod";
import {
  createDownload,
  createFaq,
  createLead,
  createProduct,
  createQuotation,
  deleteBrand,
  deleteDownload,
  deleteFaq,
  deleteProduct,
  getAllBrands,
  getAllBrandsAdmin,
  getAllDownloads,
  getAllFaqs,
  getAllLeads,
  getAllProducts,
  getAllProductsAdmin,
  getAllQuotations,
  getAllSiteContent,
  getBrandBySlug,
  getFeaturedProducts,
  getFeaturedProductsWithBrand,
  getProductById,
  getProductBySlug,
  getProductsByBrand,
  getSiteContent,
  incrementDownloadCount,
  updateBrand,
  updateDownload,
  updateFaq,
  updateLead,
  deleteLead,
  updateLeadStatus,
  updateProduct,
  updateQuotationStatus,
  upsertBrand,
  upsertSiteContent,
  getAllAdmins,
  getUserByEmail,
  setUserRole,
} from "./db";
import { notifyOwner } from "./_core/notification";
import { storagePut } from "./storage";
import { invokeLLM } from "./_core/llm";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { protectedProcedure, publicProcedure, router } from "./_core/trpc";

const adminProcedure = protectedProcedure.use(({ ctx, next }) => {
  if (ctx.user.role !== "admin") {
    throw new TRPCError({ code: "FORBIDDEN", message: "Acesso restrito a administradores." });
  }
  return next({ ctx });
});

export const appRouter = router({
  system: systemRouter,

  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // ─── Brands ──────────────────────────────────────────────────────────────
  brands: router({
    list: publicProcedure.query(() => getAllBrands()),
    listAdmin: adminProcedure.query(() => getAllBrandsAdmin()),
    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(({ input }) => getBrandBySlug(input.slug)),
    upsert: adminProcedure
      .input(
        z.object({
          id: z.number().optional(),
          slug: z.string(),
          name: z.string(),
          description: z.string().optional(),
          shortDescription: z.string().optional(),
          logoUrl: z.string().optional(),
          accentColor: z.string().optional(),
          websiteUrl: z.string().optional(),
          internalPageUrl: z.string().optional(),
          catalogUrl: z.string().optional(),
          tagline: z.string().optional(),
          lpEnabled: z.boolean().optional(),
          lpContent: z.string().optional(),
          order: z.number().optional(),
          active: z.boolean().optional(),
        })
      )
      .mutation(async ({ input }) => {
        if (input.id) {
          await updateBrand(input.id, input);
        } else {
          await upsertBrand(input);
        }
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteBrand(input.id);
        return { success: true };
      }),
  }),

  // ─── Products ─────────────────────────────────────────────────────────────
  products: router({
    list: publicProcedure.query(() => getAllProducts()),
    listAdmin: adminProcedure.query(() => getAllProductsAdmin()),
    byBrand: publicProcedure
      .input(z.object({ brandId: z.number() }))
      .query(({ input }) => getProductsByBrand(input.brandId)),
    bySlug: publicProcedure
      .input(z.object({ slug: z.string() }))
      .query(({ input }) => getProductBySlug(input.slug)),
    featured: publicProcedure.query(() => getFeaturedProducts()),
    featuredWithBrand: publicProcedure.query(() => getFeaturedProductsWithBrand()),
    create: adminProcedure
      .input(
        z.object({
          slug: z.string(),
          brandId: z.number(),
          name: z.string(),
          shortDescription: z.string().optional(),
          description: z.string().optional(),
          category: z.string().optional(),
          condition: z.enum(["new", "used"]).optional(),
          images: z.array(z.string()).optional(),
          technicalSpecs: z.record(z.string(), z.string().nullable()).optional(),
          pdfUrl: z.string().optional(),
          price: z.string().optional(),
          priceHighlight: z.boolean().optional(),
          featured: z.boolean().optional(),
          active: z.boolean().optional(),
          order: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        // Filtrar specs com valor null antes de salvar
        const cleanSpecs: Record<string, string> = {};
        if (input.technicalSpecs) {
          for (const [k, v] of Object.entries(input.technicalSpecs)) {
            if (v !== null && v !== undefined && v !== "") cleanSpecs[k] = v;
          }
        }
        // Construir objeto explícito com apenas os campos do schema — sem 'as any'
        await createProduct({
          slug: input.slug,
          brandId: input.brandId,
          name: input.name,
          shortDescription: input.shortDescription,
          description: input.description,
          category: input.category,
          condition: input.condition ?? "new",
          images: input.images ?? [],
          technicalSpecs: cleanSpecs,
          pdfUrl: input.pdfUrl,
          price: input.price,
          priceHighlight: input.priceHighlight ?? false,
          featured: input.featured ?? false,
          active: input.active ?? true,
          order: input.order ?? 0,
        });
        return { success: true };
      }),
    update: adminProcedure
      .input(
        z.object({
          id: z.number(),
          slug: z.string().optional(),
          brandId: z.number().optional(),
          name: z.string().optional(),
          shortDescription: z.string().optional(),
          description: z.string().optional(),
          category: z.string().optional(),
          condition: z.enum(["new", "used"]).optional(),
          images: z.array(z.string()).optional(),
          technicalSpecs: z.record(z.string(), z.string().nullable()).optional(),
          pdfUrl: z.string().optional(),
          price: z.string().optional(),
          priceHighlight: z.boolean().optional(),
          featured: z.boolean().optional(),
          active: z.boolean().optional(),
          order: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        // Filtrar specs com valor null antes de salvar
        if (data.technicalSpecs) {
          const cleanSpecs: Record<string, string> = {};
          for (const [k, v] of Object.entries(data.technicalSpecs)) {
            if (v !== null && v !== undefined && v !== "") cleanSpecs[k] = v;
          }
          data.technicalSpecs = cleanSpecs;
        }
        // Se o cliente enviar images: [] mas o produto já tem imagens no banco,
        // preservar as imagens existentes para evitar sobrescrita acidental
        if (data.images !== undefined && data.images.length === 0) {
          const existing = await getProductById(id);
          if (existing && Array.isArray(existing.images) && existing.images.length > 0) {
            delete data.images;
          }
        }
        await updateProduct(id, data as any);
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteProduct(input.id);
        return { success: true };
      }),
    uploadImage: adminProcedure
      .input(
        z.object({
          fileName: z.string(),
          fileBase64: z.string(),
          mimeType: z.string(),
        })
      )
      .mutation(async ({ input }) => {
        let rawBuffer = Buffer.from(input.fileBase64, "base64");
        let mimeType = input.mimeType;
        let fileName = input.fileName;

        // Converter formatos não suportados por browsers (TIFF, BMP, HEIC, etc.) para JPEG
        const nonWebFormats = ["image/tiff", "image/bmp", "image/x-bmp", "image/heic", "image/heif", "image/x-tiff"];
        const isNonWeb = nonWebFormats.includes(mimeType.toLowerCase()) ||
          /\.(tif|tiff|bmp|heic|heif)$/i.test(fileName);

        let finalBuffer: Uint8Array = rawBuffer;
        if (isNonWeb) {
          finalBuffer = await sharp(rawBuffer).jpeg({ quality: 90 }).toBuffer();
          mimeType = "image/jpeg";
          fileName = fileName.replace(/\.[^.]+$/, ".jpg");
        }

        // Sanitizar nome do arquivo: remover acentos e caracteres não-ASCII
        const sanitizedName = fileName
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "") // remove diacríticos
          .replace(/[^\x00-\x7F]/g, "")    // remove qualquer não-ASCII restante
          .replace(/\s+/g, "_")             // espaços → underscore
          .replace(/[^a-zA-Z0-9._-]/g, ""); // remove caracteres especiais
        const key = `products/${Date.now()}-${sanitizedName}`;
        const { url } = await storagePut(key, finalBuffer, mimeType);
        return { url };
      }),

    // ── Extração de dados a partir de PDF (data sheet) ────────────────────
    extractFromPdf: adminProcedure
      .input(
        z.object({
          fileName: z.string(),
          fileBase64: z.string(), // base64 do PDF
        })
      )
      .mutation(async ({ input }) => {
        // 1. Fazer upload do PDF para storage
        const pdfBuffer = Buffer.from(input.fileBase64, "base64");
        // Sanitizar nome do arquivo: remover acentos e caracteres não-ASCII
        const sanitizedPdfName = input.fileName
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/[^\x00-\x7F]/g, "")
          .replace(/\s+/g, "_")
          .replace(/[^a-zA-Z0-9._-]/g, "");
        const pdfKey = `products/datasheets/${Date.now()}-${sanitizedPdfName}`;
        const { url: pdfUrl } = await storagePut(pdfKey, pdfBuffer, "application/pdf");

        // 2. Extrair texto do PDF localmente com pdfjs-dist (legacy build para Node.js)
        let pdfText = "";
        try {
          const pdfjsLib = await import("pdfjs-dist/legacy/build/pdf.mjs");
          const uint8 = new Uint8Array(pdfBuffer);
          const doc = await pdfjsLib.getDocument({ data: uint8 }).promise;
          const pages: string[] = [];
          for (let i = 1; i <= doc.numPages; i++) {
            const page = await doc.getPage(i);
            const content = await page.getTextContent();
            const pageText = content.items
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              .map((item: any) => (typeof item.str === "string" ? item.str : ""))
              .join(" ");
            pages.push(pageText);
          }
          pdfText = pages.join("\n").slice(0, 8000);
          console.log("[extractFromPdf] PDF text extracted, length:", pdfText.length);
        } catch (parseErr) {
          console.error("[extractFromPdf] pdfjs error:", parseErr);
        }

        // 3. Chamar LLM com o TEXTO do PDF para extrair dados estruturados
        const systemPrompt = `Você é um especialista em equipamentos de movimentação de materiais (empilhadeiras, paleteiras, reach stackers, VNA). 
Analise o data sheet/lâmina técnica fornecido e extraia as informações do produto em JSON estruturado.
Sempre responda APENAS com JSON válido, sem texto adicional.`;

        const userPrompt = `Analise este data sheet de equipamento e extraia as informações em JSON com EXATAMENTE esta estrutura:
{
  "name": "nome completo do modelo (ex: MFA15/20 Electric Reach Stacker, PR20i Empilhadeira Retrátil)",
  "shortDescription": "descrição curta de 1 linha (máx 100 chars)",
  "description": "descrição completa em português com os principais diferenciais e características (2-4 parágrafos)",
  "category": "categoria do equipamento (ex: Empilhadeira Retrátil, Paleteira Elétrica, Trilateral VNA, Bateria de Lítio)",
  "brand": "APENAS o nome comercial do FABRICANTE do equipamento. Use EXATAMENTE um destes valores se aplicável: 'Paletrans' (fabricante brasileiro de empilhadeiras elétricas, slogan 'Nós Movimentamos o Brasil'), 'MiMA' (fabricante de VNA/trilaterais), 'A1 Lithium' (fabricante de baterias de lítio). NÃO use slogans, taglines ou frases de marketing como valor da marca.",
  "condition": "new",
  "technicalSpecs": {
    "Capacidade de Carga": "valor com unidade",
    "Tipo de Energia": "valor",
    "Altura de Elevação": "valor com unidade",
    "Velocidade de Translação": "valor com unidade",
    "Peso do Equipamento": "valor com unidade",
    "Tensão da Bateria": "valor com unidade",
    "Largura Total": "valor com unidade"
  },
  "highlights": ["destaque 1", "destaque 2", "destaque 3"]
}

IMPORTANTE para o campo 'brand': Identifique o fabricante pelo nome da empresa, não pelo slogan. Por exemplo, 'Paletrans' é o fabricante, 'Nós Movimentamos o Brasil' é apenas o slogan deles.
Se o data sheet contiver múltiplos modelos/variantes, use os dados do modelo principal ou da faixa mais comum.
Traduza todos os dados técnicos para português brasileiro.
Se algum campo não estiver disponível, use null.`;

        let extracted: Record<string, unknown> = {};
        try {
          // Enviar o texto extraído do PDF diretamente ao LLM
          const pdfContent = pdfText
            ? `Texto extraído do data sheet:\n\n${pdfText}\n\n${userPrompt}`
            : userPrompt;

          const llmResponse = await invokeLLM({
            messages: [
              { role: "system", content: systemPrompt },
              { role: "user", content: pdfContent },
            ],
            response_format: { type: "json_object" },
          });

          const content = llmResponse?.choices?.[0]?.message?.content ?? "{}";
          console.log("[extractFromPdf] LLM raw content:", typeof content === "string" ? content.slice(0, 500) : JSON.stringify(content).slice(0, 500));
          const parsed = JSON.parse(typeof content === "string" ? content : JSON.stringify(content));
          // O LLM pode encapsular os dados em uma chave raiz (ex: { product: {...} } ou { data: {...} })
          // Verificar se os campos estão na raiz ou aninhados
          if (parsed.name || parsed.shortDescription) {
            extracted = parsed;
          } else {
            // Tentar encontrar o objeto com os dados dentro de qualquer chave
            const nested = Object.values(parsed).find(
              (v) => v && typeof v === "object" && (v as Record<string, unknown>).name
            );
            extracted = (nested as Record<string, unknown>) ?? parsed;
          }
          console.log("[extractFromPdf] Extracted name:", extracted.name, "brand:", extracted.brand);
        } catch (err) {
          console.error("[extractFromPdf] LLM error:", err);
          // Retorna dados parciais mesmo em caso de erro do LLM
        }

        // Normalizar a marca: se o LLM retornou um slogan ou texto que não é uma marca conhecida,
        // tentar inferir pela presença de palavras-chave no texto do PDF
        let brandName = typeof extracted.brand === "string" ? extracted.brand : "";
        const knownBrands = [
          { name: "Paletrans", keywords: ["paletrans", "nós movimentamos", "movimentamos o brasil", "pr20", "pr15", "pr25"] },
          { name: "MiMA", keywords: ["mima", "mfa", "trilateral", "very narrow aisle", "vna"] },
          { name: "A1 Lithium", keywords: ["a1 lithium", "a1lithium", "lithium", "lítio", "bateria de lítio"] },
        ];
        // Verificar se a marca retornada é válida ou é um slogan
        const isValidBrand = knownBrands.some(b => b.name.toLowerCase() === brandName.toLowerCase());
        if (!isValidBrand && pdfText) {
          const pdfLower = pdfText.toLowerCase();
          for (const brand of knownBrands) {
            if (brand.keywords.some(kw => pdfLower.includes(kw))) {
              brandName = brand.name;
              console.log("[extractFromPdf] Brand inferred from PDF text:", brandName);
              break;
            }
          }
        }

        return {
          pdfUrl,
          extracted: {
            name: extracted.name ?? "",
            shortDescription: extracted.shortDescription ?? "",
            description: extracted.description ?? "",
            category: extracted.category ?? "",
            brand: brandName,
            condition: "new" as const,
            technicalSpecs: (extracted.technicalSpecs as Record<string, string>) ?? {},
            highlights: (extracted.highlights as string[]) ?? [],
          },
        };
      }),
  }),

  // ─── Leads ────────────────────────────────────────────────────────────────
  leads: router({
    create: publicProcedure
      .input(
        z.object({
          name: z.string().min(2),
          email: z.string().email().optional(),
          phone: z.string().optional(),
          company: z.string().optional(),
          message: z.string().optional(),
          source: z.string().optional(),
          productInterest: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const lead = await createLead(input);
        // Notify owner
        await notifyOwner({
          title: `Novo lead: ${input.name}`,
          content: `**Nome:** ${input.name}\n**Empresa:** ${input.company || "—"}\n**Telefone:** ${input.phone || "—"}\n**E-mail:** ${input.email || "—"}\n**Mensagem:** ${input.message || "—"}\n**Origem:** ${input.source || "website"}`,
        });
        return { success: true, id: lead?.id };
      }),
    list: adminProcedure.query(() => getAllLeads()),
    updateStatus: adminProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["new", "contacted", "qualified", "closed"]),
        })
      )
      .mutation(async ({ input }) => {
        await updateLeadStatus(input.id, input.status);
        return { success: true };
      }),
    update: adminProcedure
      .input(
        z.object({
          id: z.number(),
          notes: z.string().optional(),
          status: z.enum(["new", "contacted", "qualified", "closed"]).optional(),
          campaignMessage: z.string().optional(),
          campaignSentAt: z.date().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await updateLead(id, data);
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteLead(input.id);
        return { success: true };
      }),
    exportCsv: adminProcedure.mutation(async () => {
      const allLeads = await getAllLeads();
      const header = ["ID","Nome","Empresa","Telefone","E-mail","Origem","Interesse","Status","Notas","Data"];
      const rows = allLeads.map(l => [
        l.id,
        l.name ?? "",
        l.company ?? "",
        l.phone ?? "",
        l.email ?? "",
        l.source ?? "",
        l.productInterest ?? "",
        l.status,
        (l.notes ?? "").replace(/\n/g, " "),
        l.createdAt ? new Date(l.createdAt).toLocaleDateString("pt-BR") : "",
      ]);
      const csv = [header, ...rows]
        .map(row => row.map(v => `"${String(v).replace(/"/g, '""')}"`).join(","))
        .join("\n");
      return { csv };
    }),
    sendCampaign: adminProcedure
      .input(
        z.object({
          leadIds: z.array(z.number()),
          message: z.string().min(10),
          channel: z.enum(["whatsapp", "email"]),
        })
      )
      .mutation(async ({ input }) => {
        const allLeads = await getAllLeads();
        const targets = allLeads.filter(l => input.leadIds.includes(l.id));
        const now = new Date();
        for (const lead of targets) {
          await updateLead(lead.id, { campaignMessage: input.message, campaignSentAt: now });
        }
        // Notificar owner sobre o envio
        await notifyOwner({
          title: `📣 Campanha enviada para ${targets.length} lead(s)`,
          content: `**Canal:** ${input.channel}\n**Leads:** ${targets.map(l => l.name).join(", ")}\n**Mensagem:** ${input.message}`,
        });
        return { success: true, count: targets.length, targets: targets.map(l => ({ id: l.id, name: l.name, phone: l.phone, email: l.email })) };
      }),
  }),

  // ─── Admin Users ──────────────────────────────────────────────────────────
  adminUsers: router({
    listAdmins: adminProcedure.query(() => getAllAdmins()),
    findByEmail: adminProcedure
      .input(z.object({ email: z.string().email() }))
      .query(({ input }) => getUserByEmail(input.email)),
    promoteByEmail: adminProcedure
      .input(z.object({ email: z.string().email() }))
      .mutation(async ({ input }) => {
        const user = await getUserByEmail(input.email);
        if (!user) {
          throw new TRPCError({
            code: "NOT_FOUND",
            message: "Nenhum usuário encontrado com este e-mail. O usuário precisa ter feito login no site ao menos uma vez.",
          });
        }
        if (user.role === "admin") {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Este usuário já é administrador." });
        }
        await setUserRole(user.id, "admin");
        return { success: true, name: user.name, email: user.email };
      }),
    revokeAdmin: adminProcedure
      .input(z.object({ userId: z.number() }))
      .mutation(async ({ input, ctx }) => {
        if (input.userId === ctx.user.id) {
          throw new TRPCError({ code: "BAD_REQUEST", message: "Você não pode remover seu próprio acesso de admin." });
        }
        await setUserRole(input.userId, "user");
        return { success: true };
      }),
  }),

  // ─── Site Content ─────────────────────────────────────────────────────────
  content: router({
    get: publicProcedure
      .input(z.object({ key: z.string() }))
      .query(({ input }) => getSiteContent(input.key)),
    getAll: adminProcedure.query(() => getAllSiteContent()),
    upsert: adminProcedure
      .input(
        z.object({
          key: z.string(),
          value: z.string(),
          type: z.enum(["text", "number", "json", "html"]).optional(),
          label: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        await upsertSiteContent(input);
        return { success: true };
      }),
  }),
  // ─── Quotations (Cotações Rápidas) ───────────────────────────────────────────────────
  quotations: router({
    create: publicProcedure
      .input(
        z.object({
          name: z.string().min(2, "Nome obrigatório"),
          company: z.string().optional(),
          phone: z.string().min(8, "Telefone obrigatório"),
          email: z.string().email("E-mail inválido").optional().or(z.literal("")),
          brand: z.enum(["Paletrans", "MiMA", "A1 Lithium", "Outro"]),
          equipmentType: z.string().optional(),
          message: z.string().optional(),
          source: z.string().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const quotation = await createQuotation({
          ...input,
          email: input.email || undefined,
          source: input.source || "solucoes",
        });
        await notifyOwner({
          title: `📋 Nova cotação: ${input.brand} — ${input.name}`,
          content: `**Nome:** ${input.name}\n**Empresa:** ${input.company || "—"}\n**Telefone:** ${input.phone}\n**E-mail:** ${input.email || "—"}\n**Marca de interesse:** ${input.brand}\n**Equipamento:** ${input.equipmentType || "—"}\n**Mensagem:** ${input.message || "—"}\n**Origem:** ${input.source || "solucoes"}`,
        });
        return { success: true, id: quotation?.id };
      }),
    list: adminProcedure.query(() => getAllQuotations()),
    updateStatus: adminProcedure
      .input(
        z.object({
          id: z.number(),
          status: z.enum(["new", "contacted", "closed"]),
        })
      )
      .mutation(async ({ input }) => {
        await updateQuotationStatus(input.id, input.status);
        return { success: true };
      }),
  }),
  // ─── Downloads ─────────────────────────────────────────────────────────────────────────────────────────
  downloads: router({
    list: publicProcedure
      .input(z.object({ activeOnly: z.boolean().optional() }))
      .query(({ input }) => getAllDownloads(input.activeOnly ?? true)),
    listAdmin: adminProcedure.query(() => getAllDownloads(false)),
    create: adminProcedure
      .input(
        z.object({
          title: z.string().min(2),
          description: z.string().optional(),
          category: z.string().default("catalogo"),
          brand: z.string().optional(),
          fileUrl: z.string().min(1, "URL do arquivo é obrigatória").refine(
            (v) => v.startsWith("/") || v.startsWith("http://") || v.startsWith("https://"),
            { message: "URL do arquivo inválida" }
          ),
          fileSize: z.string().optional(),
          fileType: z.string().optional(),
          active: z.boolean().optional(),
          order: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const result = await createDownload(input);
        return { success: true, id: result?.id };
      }),
    update: adminProcedure
      .input(
        z.object({
          id: z.number(),
          title: z.string().min(2).optional(),
          description: z.string().optional(),
          category: z.string().optional(),
          brand: z.string().optional(),
          fileUrl: z.string().refine(
            (v) => v.startsWith("/") || v.startsWith("http://") || v.startsWith("https://"),
            { message: "URL do arquivo inválida" }
          ).optional(),
          fileSize: z.string().optional(),
          fileType: z.string().optional(),
          active: z.boolean().optional(),
          order: z.number().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await updateDownload(id, data);
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteDownload(input.id);
        return { success: true };
      }),
    trackDownload: publicProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await incrementDownloadCount(input.id);
        return { success: true };
      }),
  }),
  // ─── FAQs ───────────────────────────────────────────────────────────────────────────────────────────────
  faqs: router({
    list: publicProcedure
      .input(z.object({ activeOnly: z.boolean().optional() }))
      .query(({ input }) => getAllFaqs(input.activeOnly ?? true)),
    listAdmin: adminProcedure.query(() => getAllFaqs(false)),
    create: adminProcedure
      .input(
        z.object({
          question: z.string().min(5),
          answer: z.string().min(5),
          category: z.string().optional(),
          order: z.number().optional(),
          active: z.boolean().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const result = await createFaq(input);
        return { success: true, id: result?.id };
      }),
    update: adminProcedure
      .input(
        z.object({
          id: z.number(),
          question: z.string().min(5).optional(),
          answer: z.string().min(5).optional(),
          category: z.string().optional(),
          order: z.number().optional(),
          active: z.boolean().optional(),
        })
      )
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        await updateFaq(id, data);
        return { success: true };
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => {
        await deleteFaq(input.id);
        return { success: true };
      }),
  }),
});
export type AppRouter = typeof appRouter;
