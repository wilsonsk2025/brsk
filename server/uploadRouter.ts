import { Router } from "express";
import multer from "multer";
import { storagePut } from "./storage";
import path from "path";

const router = Router();

// Use memory storage — file goes directly to S3, never touches disk
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 }, // 50 MB
});

// MIME type → human-readable type label
function detectFileType(mimetype: string, ext: string): string {
  if (mimetype === "application/pdf" || ext === ".pdf") return "PDF";
  if (
    mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    ext === ".docx"
  )
    return "DOCX";
  if (mimetype === "application/msword" || ext === ".doc") return "DOC";
  if (
    mimetype === "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" ||
    ext === ".xlsx"
  )
    return "XLSX";
  if (mimetype === "application/vnd.ms-excel" || ext === ".xls") return "XLS";
  if (
    mimetype === "application/vnd.openxmlformats-officedocument.presentationml.presentation" ||
    ext === ".pptx"
  )
    return "PPTX";
  if (mimetype === "application/vnd.ms-powerpoint" || ext === ".ppt") return "PPT";
  if (mimetype.startsWith("image/")) return "Imagem";
  if (mimetype === "application/zip" || ext === ".zip") return "ZIP";
  return "Arquivo";
}

// Keyword patterns for category detection
const CATEGORY_PATTERNS: Array<{ keywords: string[]; value: string; label: string }> = [
  {
    keywords: ["catálogo", "catalogo", "catalog", "linha", "portfolio", "portfólio", "brochura"],
    value: "catalogo",
    label: "Catálogo",
  },
  {
    keywords: ["manual", "operação", "operacao", "instrução", "instrucao", "guia", "guide", "user"],
    value: "manual",
    label: "Manual",
  },
  {
    keywords: [
      "ficha",
      "spec",
      "técnica",
      "tecnica",
      "datasheet",
      "data-sheet",
      "especificação",
      "especificacao",
      "lamina",
      "lâmina",
    ],
    value: "ficha_tecnica",
    label: "Ficha Técnica",
  },
  {
    keywords: ["certificado", "cert", "iso", "homologação", "homologacao", "aprovação", "aprovacao"],
    value: "certificado",
    label: "Certificado",
  },
];

// Keyword patterns for brand detection
const BRAND_PATTERNS: Array<{ keywords: string[]; brand: string }> = [
  { keywords: ["paletrans", "pt16", "pt25", "pr16", "pr20", "px16", "px20", "pc16", "pc25", "ptl"], brand: "Paletrans" },
  { keywords: ["mima", "mimaforklift", "vna", "trilateral"], brand: "MiMA" },
  { keywords: ["a1", "lithium", "litio", "lítio", "a1-litio", "a1lithium"], brand: "A1 Lithium" },
  { keywords: ["hangcha", "hc", "xc"], brand: "Hangcha" },
];

// Guess category from filename
function guessCategory(filename: string): { value: string; label: string } {
  const lower = filename.toLowerCase();
  for (const pattern of CATEGORY_PATTERNS) {
    if (pattern.keywords.some((kw) => lower.includes(kw))) {
      return { value: pattern.value, label: pattern.label };
    }
  }
  return { value: "catalogo", label: "Catálogo" };
}

// Guess brand from filename
function guessBrand(filename: string): string | null {
  const lower = filename.toLowerCase();
  for (const pattern of BRAND_PATTERNS) {
    if (pattern.keywords.some((kw) => lower.includes(kw))) {
      return pattern.brand;
    }
  }
  return null;
}

// Format bytes to human-readable size
function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// Clean filename to a readable title
function filenameToTitle(filename: string): string {
  const noExt = filename.replace(/\.[^/.]+$/, ""); // remove extension
  return noExt
    .replace(/[-_]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .split(" ")
    .map((w) => {
      // Keep model codes uppercase (e.g. PT16, PR20, VNA)
      if (/^[A-Z0-9]{2,6}$/.test(w)) return w;
      return w.charAt(0).toUpperCase() + w.slice(1).toLowerCase();
    })
    .join(" ");
}

// Generate a smart description based on detected metadata
function generateDescription(
  title: string,
  category: { label: string },
  brand: string | null,
  fileType: string
): string {
  const parts: string[] = [];

  if (category.label === "Ficha Técnica") {
    parts.push(`Ficha técnica completa`);
    if (brand) parts.push(`do equipamento ${brand}`);
    parts.push(`com especificações técnicas, dimensões e capacidades.`);
  } else if (category.label === "Manual") {
    parts.push(`Manual de operação e manutenção`);
    if (brand) parts.push(`— ${brand}`);
    parts.push(`com instruções detalhadas de uso seguro e procedimentos de manutenção.`);
  } else if (category.label === "Catálogo") {
    parts.push(`Catálogo`);
    if (brand) parts.push(`${brand}`);
    parts.push(`com linha completa de produtos, especificações e opcionais disponíveis.`);
  } else if (category.label === "Certificado") {
    parts.push(`Certificado`);
    if (brand) parts.push(`${brand}`);
    parts.push(`— documento oficial de conformidade e homologação.`);
  } else {
    parts.push(`Documento ${fileType}`);
    if (brand) parts.push(`— ${brand}`);
    parts.push(`disponível para download.`);
  }

  return parts.join(" ");
}

/**
 * POST /api/upload/download-file
 * Accepts multipart/form-data with field "file"
 * Uploads to S3 and returns auto-extracted metadata
 */
router.post("/download-file", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      res.status(400).json({ error: "Nenhum arquivo enviado" });
      return;
    }

    const { originalname, mimetype, size, buffer } = req.file;
    const ext = path.extname(originalname).toLowerCase();

    // Upload to S3
    const storageKey = `downloads/${Date.now()}_${originalname.replace(/\s+/g, "_")}`;
    const { url } = await storagePut(storageKey, buffer, mimetype);

    // Auto-extract metadata
    const fileType = detectFileType(mimetype, ext);
    const category = guessCategory(originalname);
    const brand = guessBrand(originalname);
    const title = filenameToTitle(originalname);
    const fileSize = formatFileSize(size);
    const description = generateDescription(title, category, brand, fileType);

    const metadata = {
      url,
      title,
      fileType,
      fileSize,
      category: category.value,
      categoryLabel: category.label,
      brand,
      description,
    };

    res.json({ success: true, ...metadata });
  } catch (err: any) {
    console.error("[upload/download-file]", err);
    res.status(500).json({ error: err.message || "Erro ao fazer upload" });
  }
});

export default router;
