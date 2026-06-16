import { Link } from "wouter";
import {
  MessageCircle,
  Mail,
  MapPin,
  Linkedin,
  Instagram,
  Facebook,
  Settings,
  Clock,
  Phone,
  ChevronRight,
  Shield,
} from "lucide-react";
import { useAuth } from "@/_core/hooks/useAuth";

const WA_NUMBER = "5511993511560";
const WA_MSG = encodeURIComponent(
  "Olá! Vim pelo site da SK Empilhadeiras e gostaria de mais informações."
);
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;

const NAV_PRODUTOS = [
  { label: "Empilhadeiras Paletrans", href: "/produtos/paletrans/novos" },
  { label: "Soluções VNA MiMA", href: "/solucoes/mima" },
  { label: "Baterias A1 Lithium", href: "/solucoes/a1-lithium" },
  { label: "Aluguel de Frota", href: "/aluguel" },
];

const NAV_SERVICOS = [
  { label: "Manutenção Preventiva", href: "/servicos" },
  { label: "Manutenção Corretiva", href: "/servicos" },
  { label: "Peças de Reposição", href: "/servicos" },
  { label: "Suporte Técnico", href: "/servicos" },
  { label: "Programa Trade-In", href: "/servicos#trade-in" },
];

const NAV_RECURSOS = [
  { label: "Calculadora de Espaço", href: "/calculadora-espaco" },
  { label: "Lítio vs GLP", href: "/calculadora-litio-glp" },
  { label: "Downloads", href: "/downloads" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
];

function FooterNavList({ items }: { items: { label: string; href: string }[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item.label}>
          <Link
            href={item.href}
            className="group flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors duration-200"
          >
            <ChevronRight
              size={12}
              className="text-[#D32F2F] shrink-0 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
            />
            {item.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  const { user, isAuthenticated } = useAuth();
  const isAdmin = isAuthenticated && user?.role === "admin";

  return (
    <footer className="bg-[#0b0f19] text-white">

      {/* ── Faixa de Parceiros ── */}
      <div className="border-t border-b border-white/6 bg-[#0e1320]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
          <p className="text-center text-[10px] font-semibold uppercase tracking-[0.25em] text-gray-600 mb-6">
            Distribuidores Oficiais Autorizados
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            {/* Paletrans */}
            <div className="flex flex-col items-center gap-2">
              <div className="h-10 flex items-center justify-center px-5 rounded-md bg-white/5 hover:bg-white/10 transition-colors duration-200 border border-white/6">
                <img
                  src="/manus-storage/paletrans-logo_6dac7919.svg"
                  alt="Paletrans"
                  className="h-6 w-auto object-contain"
                />
              </div>
              <span className="text-[10px] text-gray-600 tracking-widest uppercase">Paletrans</span>
            </div>

            <div className="hidden md:block w-px h-8 bg-white/8" />

            {/* MiMA */}
            <div className="flex flex-col items-center gap-2">
              <div className="h-10 flex items-center justify-center px-5 rounded-md bg-white/5 hover:bg-white/10 transition-colors duration-200 border border-white/6">
                <img
                  src="/manus-storage/logomima_6350e847.png"
                  alt="MiMA"
                  className="h-6 w-auto object-contain"
                />
              </div>
              <span className="text-[10px] text-gray-600 tracking-widest uppercase">MiMA VNA</span>
            </div>

            <div className="hidden md:block w-px h-8 bg-white/8" />

            {/* A1 Lithium */}
            <div className="flex flex-col items-center gap-2">
              <div className="h-10 flex items-center justify-center px-5 rounded-md bg-white/5 hover:bg-white/10 transition-colors duration-200 border border-white/6">
                <span className="text-white font-bold text-sm tracking-wide">
                  A1 <span className="text-[#00A651]">Lithium</span>
                </span>
              </div>
              <span className="text-[10px] text-gray-600 tracking-widest uppercase">A1 Lithium</span>
            </div>
          </div>
        </div>
      </div>

      {/* ── Corpo Principal ── */}
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">

          {/* Col 1 — Identidade (3 colunas) */}
          <div className="lg:col-span-3 flex flex-col gap-5">
            <img
              src="/manus-storage/logoSKbrancocomfundopreto_ccc308d2.jpg"
              alt="SK Empilhadeiras"
              className="h-14 w-auto object-contain rounded-lg self-start"
            />

            <p className="text-gray-400 text-sm leading-relaxed">
              Distribuidora e locadora autorizada de empilhadeiras elétricas, soluções VNA e baterias de lítio.
            </p>

            {/* Selos */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Shield size={12} className="text-[#D32F2F] shrink-0" />
                <span>Distribuidora autorizada desde 2010</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <Clock size={12} className="text-[#D32F2F] shrink-0" />
                <span>Seg–Sex: 8h–18h · Sáb: 8h–12h</span>
              </div>
            </div>

            {/* Redes Sociais */}
            <div className="flex items-center gap-2.5 mt-1">
              <a
                href="https://www.facebook.com/skempilhadeiras/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/6 border border-white/8 hover:bg-[#D32F2F] hover:border-[#D32F2F] flex items-center justify-center transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook size={15} />
              </a>
              <a
                href="https://linkedin.com/company/sk-empilhadeiras"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/6 border border-white/8 hover:bg-[#D32F2F] hover:border-[#D32F2F] flex items-center justify-center transition-all duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={15} />
              </a>
              <a
                href="https://instagram.com/skempilhadeiras"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/6 border border-white/8 hover:bg-[#D32F2F] hover:border-[#D32F2F] flex items-center justify-center transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram size={15} />
              </a>
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Col 2 — Produtos (2 colunas) */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-[11px] uppercase tracking-[0.15em] mb-4 pb-2.5 border-b border-white/8">
              Produtos
            </h4>
            <FooterNavList items={NAV_PRODUTOS} />
          </div>

          {/* Col 3 — Serviços (2 colunas) */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-[11px] uppercase tracking-[0.15em] mb-4 pb-2.5 border-b border-white/8">
              Serviços
            </h4>
            <FooterNavList items={NAV_SERVICOS} />
          </div>

          {/* Col 4 — Recursos (2 colunas) */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-[11px] uppercase tracking-[0.15em] mb-4 pb-2.5 border-b border-white/8">
              Recursos
            </h4>
            <FooterNavList items={NAV_RECURSOS} />
          </div>

          {/* Col 5 — Contato (2 colunas) */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-semibold text-[11px] uppercase tracking-[0.15em] mb-4 pb-2.5 border-b border-white/8">
              Contato
            </h4>
            <ul className="space-y-4">
              {/* WhatsApp — destaque */}
              <li>
                <a
                  href={WA_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-[#25D366]/10 border border-[#25D366]/20 rounded-lg px-3 py-2.5 hover:bg-[#25D366]/20 transition-colors duration-200"
                >
                  <MessageCircle size={16} className="text-[#25D366] shrink-0" />
                  <div>
                    <div className="text-[10px] text-[#25D366] font-semibold uppercase tracking-wider">WhatsApp</div>
                    <div className="text-sm font-semibold text-white">(11) 9.9351-1560</div>
                  </div>
                </a>
              </li>

              {/* Telefone fixo */}
              <li>
                <a
                  href="tel:+551124491681"
                  className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <Phone size={14} className="text-gray-600 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[10px] text-gray-600 uppercase tracking-wider">Telefone</div>
                    <div className="text-sm">(11) 2449-1681</div>
                  </div>
                </a>
              </li>

              {/* E-mail */}
              <li>
                <a
                  href="mailto:vendas@brsk.com.br"
                  className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <Mail size={14} className="text-gray-600 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[10px] text-gray-600 uppercase tracking-wider">E-mail</div>
                    <div className="text-sm">vendas@brsk.com.br</div>
                  </div>
                </a>
              </li>

              {/* Jundiaí */}
              <li>
                <div className="flex items-start gap-3 text-gray-400">
                  <MapPin size={14} className="text-gray-600 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[10px] text-gray-600 uppercase tracking-wider mb-0.5">Jundiaí — SP</div>
                    <div className="text-sm leading-snug">Rua Honorato Spiandorim, 168</div>
                  </div>
                </div>
              </li>

              {/* Itajaí */}
              <li>
                <div className="flex items-start gap-3 text-gray-400">
                  <MapPin size={14} className="text-gray-600 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[10px] text-gray-600 uppercase tracking-wider mb-0.5">Itajaí — SC</div>
                    <div className="text-sm leading-snug text-gray-500">Unidade Sul do Brasil</div>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* ── Tagline central ── */}
      <div className="border-t border-white/6">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-center">
          <p className="text-base text-gray-500 italic tracking-wide text-center">
            "Não movimentamos cargas. Movimentamos indústrias."
          </p>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-white/6 bg-[#080b12]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-600 text-xs text-center sm:text-left">
            © {new Date().getFullYear()} SK Empilhadeiras do Brasil Ltda.
            <span className="mx-2 text-gray-700">·</span>
            CNPJ 14.304.388/0001-29
            <span className="mx-2 text-gray-700">·</span>
            Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <Link href="/sobre" className="text-gray-600 hover:text-gray-300 text-xs transition-colors">
              Sobre
            </Link>
            <Link href="/contato" className="text-gray-600 hover:text-gray-300 text-xs transition-colors">
              Contato
            </Link>
            <Link href="/faq" className="text-gray-600 hover:text-gray-300 text-xs transition-colors">
              FAQ
            </Link>
            <Link href="/privacidade" className="text-gray-600 hover:text-gray-300 text-xs transition-colors">
              Política de Privacidade
            </Link>
            {isAdmin && (
              <Link
                href="/admin"
                className="flex items-center gap-1 text-gray-600 hover:text-[#D32F2F] text-xs transition-colors border border-white/8 hover:border-[#D32F2F]/40 rounded px-2 py-1"
              >
                <Settings size={11} />
                Admin
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
