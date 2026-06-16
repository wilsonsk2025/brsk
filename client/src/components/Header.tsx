import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown, MessageCircle, Phone, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { useAuth } from "@/_core/hooks/useAuth";

const WA_NUMBER = "5511993511560";
const WA_MSG = encodeURIComponent("Olá! Vim pelo site da SK Empilhadeiras e gostaria de mais informações.");
const WA_URL = `https://wa.me/${WA_NUMBER}?text=${WA_MSG}`;

const navItems = [
  { label: "Home", href: "/" },
  { label: "Sobre", href: "/sobre" },
  {
    label: "Soluções",
    children: [
      { label: "Paletrans", href: "/solucoes/paletrans" },
      { label: "MiMA — VNA", href: "/solucoes/mima" },
      { label: "A1 Lithium", href: "/solucoes/a1-lithium" },
    ],
  },
  {
    label: "Produtos",
    children: [
      { label: "Paletrans — Novos", href: "/produtos/paletrans/novos" },
      { label: "MiMA — VNA", href: "/produtos/mima" },
      { label: "Baterias A1 Lithium", href: "/produtos/a1-lithium" },
      { label: "Usados", href: "/produtos/paletrans/usados" },
    ],
  },
  { label: "Aluguel", href: "/aluguel" },
  { label: "Serviços", href: "/servicos" },
  {
    label: "Recursos",
    children: [
      { label: "Calculadora de Espaço", href: "/calculadora-espaco" },
      { label: "Calculadora Lítio vs GLP", label2: "Lítio vs GLP", href: "/calculadora-litio-glp" },
      { label: "Downloads", href: "/downloads" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  { label: "Contato", href: "/contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const isAdmin = isAuthenticated && user?.role === "admin";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-white shadow-md shadow-black/8"
          : "bg-white/98 backdrop-blur-sm shadow-sm"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <img
            src="/manus-storage/logoSKvermelhosemfundo_3d51a4af.jpg"
            alt="SK Empilhadeiras"
            className="h-10 w-auto object-contain"
          />
          <div className="hidden sm:flex flex-col leading-none">
            <span className="text-gray-900 font-black text-[14px] tracking-widest leading-none">SK EMPILHADEIRAS</span>
            <span className="text-gray-400 text-[8px] tracking-wider leading-none mt-0.5">Paletrans · MiMA · A1</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-0.5">
          {navItems.map((item) =>
            item.children ? (
              <DropdownMenu key={item.label}>
                <DropdownMenuTrigger asChild>
                  <button
                    className={cn(
                      "flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200",
                      "text-gray-700 hover:text-[#D32F2F] hover:bg-red-50"
                    )}
                  >
                    {item.label}
                    <ChevronDown size={14} className="opacity-60" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="min-w-[200px]">
                  {item.children.map((child) => (
                    <DropdownMenuItem key={child.href} asChild>
                      <Link href={child.href} className="cursor-pointer">
                        {child.label}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                  {item.label === "Recursos" && (
                    <>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild>
                        <Link
                          href={isAdmin ? "/admin" : "/admin/login"}
                          className="cursor-pointer flex items-center gap-2 text-[#D32F2F] font-semibold"
                        >
                          <Settings size={13} />
                          {isAdmin ? "Painel Admin" : "Acesso Admin"}
                        </Link>
                      </DropdownMenuItem>
                    </>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link
                key={item.href}
                href={item.href!}
                className={cn(
                  "px-3 py-2 text-sm font-medium rounded-md transition-colors duration-200",
                  location === item.href
                    ? "text-[#D32F2F] bg-red-50"
                    : "text-gray-700 hover:text-[#D32F2F] hover:bg-red-50"
                )}
              >
                {item.label}
              </Link>
            )
          )}
        </nav>

        {/* CTAs */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <a href={WA_URL} target="_blank" rel="noopener noreferrer">
            <Button
              size="sm"
              className="bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold gap-2 sk-btn-scale"
            >
              <MessageCircle size={15} />
              WhatsApp
            </Button>
          </a>
          <Link href="/contato">
            <Button
              size="sm"
              variant="outline"
              className="border-[#D32F2F] text-[#D32F2F] hover:bg-[#D32F2F] hover:text-white font-semibold sk-btn-scale"
            >
              Fale Conosco
            </Button>
          </Link>
        </div>

        {/* Mobile Menu */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <button className="lg:hidden p-2 rounded-md text-gray-700 hover:text-[#D32F2F] hover:bg-red-50 transition-colors">
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-[300px] p-0">
            <div className="flex flex-col h-full">
              {/* Mobile Header */}
              <div className="flex items-center gap-3 p-5 border-b border-gray-100">
                <img
                  src="/manus-storage/logoSKvermelhosemfundo_3d51a4af.jpg"
                  alt="SK"
                  className="h-9 w-auto object-contain"
                />
                <div>
                  <div className="text-[#D32F2F] font-black text-base tracking-widest leading-none">SK</div>
                  <div className="text-[#D32F2F] font-extrabold text-[9px] tracking-[0.2em]">EMPILHADEIRAS</div>
                </div>
              </div>

              {/* Mobile Nav Items */}
              <nav className="flex-1 overflow-y-auto p-4 space-y-1">
                {navItems.map((item) =>
                  item.children ? (
                    <div key={item.label}>
                      <div className="text-xs font-bold text-gray-400 uppercase tracking-wider px-3 pt-4 pb-1">
                        {item.label}
                      </div>
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-3 py-2 text-sm text-gray-700 hover:text-[#D32F2F] hover:bg-red-50 rounded-md transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                      {item.label === "Recursos" && (
                        <>
                          <div className="border-t border-gray-100 mt-1 mb-1" />
                          <Link
                            href={isAdmin ? "/admin" : "/admin/login"}
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-[#D32F2F] hover:bg-red-50 rounded-md transition-colors"
                          >
                            <Settings size={13} />
                            {isAdmin ? "Painel Admin" : "Acesso Admin"}
                          </Link>
                        </>
                      )}
                    </div>
                  ) : (
                    <Link
                      key={item.href}
                      href={item.href!}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "block px-3 py-2 text-sm font-medium rounded-md transition-colors",
                        location === item.href
                          ? "text-[#D32F2F] bg-red-50"
                          : "text-gray-700 hover:text-[#D32F2F] hover:bg-red-50"
                      )}
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </nav>

              {/* Mobile CTAs */}
              <div className="p-4 border-t border-gray-100 space-y-2">
                <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="block">
                  <Button className="w-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold gap-2">
                    <MessageCircle size={16} />
                    Falar no WhatsApp
                  </Button>
                </a>
                <a href="tel:+551124491681" className="block">
                  <Button variant="outline" className="w-full border-gray-200 text-gray-700 gap-2">
                    <Phone size={16} />
                    (11) 2449-1681
                  </Button>
                </a>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
