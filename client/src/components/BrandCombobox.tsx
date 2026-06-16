import { useState, useRef, useEffect } from "react";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { ChevronDown, Plus, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Brand = { id: number; name: string; slug: string };

interface BrandComboboxProps {
  value: number; // brandId selecionado (0 = nenhum)
  onChange: (brandId: number) => void;
  required?: boolean;
  className?: string;
}

function slugify(name: string) {
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default function BrandCombobox({ value, onChange, required, className }: BrandComboboxProps) {
  const utils = trpc.useUtils();
  const { data: brands = [], isLoading } = trpc.brands.listAdmin.useQuery();

  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const createMut = trpc.brands.upsert.useMutation({
    onSuccess: async () => {
      await utils.brands.listAdmin.invalidate();
      await utils.brands.list.invalidate();
      toast.success(`Marca "${search}" criada com sucesso!`);
      setIsCreating(false);
    },
    onError: (e) => {
      toast.error(e.message);
      setIsCreating(false);
    },
  });

  // Fechar ao clicar fora
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setSearch("");
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Focar no input ao abrir
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const selectedBrand = brands.find((b) => b.id === value);

  const filtered = brands.filter((b) =>
    b.name.toLowerCase().includes(search.toLowerCase())
  );

  const exactMatch = brands.find(
    (b) => b.name.toLowerCase() === search.toLowerCase()
  );

  const showCreateOption = search.trim().length >= 2 && !exactMatch;

  async function handleCreate() {
    const name = search.trim();
    if (!name) return;
    setIsCreating(true);
    // Criar a marca e depois selecionar ela
    createMut.mutate(
      { name, slug: slugify(name) },
      {
        onSuccess: async () => {
          // Aguardar a lista atualizar e selecionar a nova marca
          await utils.brands.listAdmin.invalidate();
          // Buscar a marca recém-criada
          const updated = await utils.brands.listAdmin.fetch();
          const newBrand = updated.find((b: Brand) => b.name.toLowerCase() === name.toLowerCase());
          if (newBrand) {
            onChange(newBrand.id);
          }
          setIsOpen(false);
          setSearch("");
        },
      }
    );
  }

  function handleSelect(brand: Brand) {
    onChange(brand.id);
    setIsOpen(false);
    setSearch("");
  }

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      {/* Trigger */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-full flex items-center justify-between border rounded-md px-3 py-2 text-sm bg-white transition-colors",
          "focus:outline-none focus:ring-2 focus:ring-[#D32F2F]/30",
          isOpen ? "border-[#D32F2F]/50 ring-2 ring-[#D32F2F]/20" : "border-gray-200 hover:border-gray-300",
          !value && "text-gray-400"
        )}
      >
        <span className={value ? "text-gray-900 font-medium" : "text-gray-400"}>
          {isLoading ? "Carregando marcas..." : selectedBrand ? selectedBrand.name : "Selecione ou crie uma marca"}
        </span>
        <ChevronDown
          size={16}
          className={cn("text-gray-400 transition-transform", isOpen && "rotate-180")}
        />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute z-50 top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-xl shadow-xl overflow-hidden">
          {/* Search input */}
          <div className="p-2 border-b">
            <input
              ref={inputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar ou digitar nova marca..."
              className="w-full px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#D32F2F]/30"
              onKeyDown={(e) => {
                if (e.key === "Enter" && showCreateOption) {
                  e.preventDefault();
                  handleCreate();
                }
                if (e.key === "Escape") {
                  setIsOpen(false);
                  setSearch("");
                }
              }}
            />
          </div>

          {/* Options list */}
          <div className="max-h-48 overflow-y-auto">
            {filtered.length === 0 && !showCreateOption && (
              <div className="px-3 py-4 text-center text-sm text-gray-400">
                Nenhuma marca encontrada
              </div>
            )}

            {filtered.map((brand) => (
              <button
                key={brand.id}
                type="button"
                onClick={() => handleSelect(brand)}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-2.5 text-sm hover:bg-gray-50 transition-colors text-left",
                  value === brand.id && "bg-[#D32F2F]/5 text-[#D32F2F]"
                )}
              >
                <span className="font-medium">{brand.name}</span>
                {value === brand.id && <Check size={14} className="text-[#D32F2F]" />}
              </button>
            ))}
          </div>

          {/* Create new option */}
          {showCreateOption && (
            <div className="border-t">
              <button
                type="button"
                onClick={handleCreate}
                disabled={isCreating}
                className="w-full flex items-center gap-2 px-3 py-2.5 text-sm text-[#D32F2F] hover:bg-[#D32F2F]/5 transition-colors font-medium"
              >
                {isCreating ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <Plus size={14} />
                )}
                {isCreating ? "Criando..." : `Criar marca "${search.trim()}"`}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
