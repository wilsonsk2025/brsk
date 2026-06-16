import ModeloPageTemplate from "../ModeloPageTemplate";

const MIMA_LOGO = "/manus-storage/mima-logo_9e3b0a3c.png";
const BRAND_COLOR = "#C8102E";

export default function Rebocador() {
  return (
    <ModeloPageTemplate
      data={{
        brand: "MiMA",
        brandColor: BRAND_COLOR,
        brandLogo: MIMA_LOGO,
        brandPath: "/solucoes/mima",
        brandLabel: "Soluções MiMA",
        name: "Rebocador",
        subtitle: "Electric Tow Tractor",
        badge: "Milk Run",
        tagline:
          "Rebocador elétrico MiMA para milk run e movimentação de trens de carga — tração de até 100.000 kg com zero emissões e custo operacional mínimo.",
        description:
          "Rebocador elétrico MiMA para milk run, trens de carga e movimentação interna. Tração até 100.000 kg. Distribuidor oficial SK Empilhadeiras.",
        image: "/manus-storage/mima-tow-tractor_69511ca7.png",
        specs: [
          { label: "Capacidade de tração", value: "Até 100.000 kg" },
          { label: "Velocidade máxima", value: "Até 14 km/h" },
          { label: "Alimentação", value: "Elétrica (bateria)" },
          { label: "Tipo de operação", value: "Milk run / trem de carga" },
          { label: "Emissões", value: "Zero emissões" },
          { label: "Uso", value: "Interno e externo" },
          { label: "Controle", value: "Operador a bordo ou a pé" },
          { label: "Aplicação", value: "Linhas de produção, armazéns, CD" },
        ],
        benefits: [
          "Tração de até 100.000 kg — substitui múltiplos equipamentos de movimentação",
          "Zero emissões — operação segura em ambientes fechados e linhas de produção",
          "Milk run eficiente — abastecimento contínuo de linhas de produção sem interrupção",
          "Baixo custo operacional — elétrico vs. combustão, manutenção mínima",
          "Versátil: opera com reboque, plataformas e trens de carga customizados",
          "Silencioso — não interfere na comunicação em ambientes de produção",
        ],
        applications: [
          "Linhas de produção automotiva",
          "Indústria de bens de consumo",
          "Centros de distribuição",
          "Aeroportos e hangares",
          "Indústria farmacêutica",
          "Operações de milk run",
          "Movimentação de trens de carga",
        ],
        relatedModels: [
          { name: "Trilateral VNA", path: "/modelos/mima/trilateral-vna", image: "/manus-storage/mima-narrow-aisle_38bff47d.png" },
          { name: "Multidirecional", path: "/modelos/mima/multidirecional", image: "/manus-storage/mima-multidirectional_7a2e1f4b.png" },
          { name: "Articulada", path: "/modelos/mima/articulada", image: "/manus-storage/mima-articulated_d4c8e2a1.png" },
          { name: "Contrabalançada", path: "/modelos/mima/contrabalan%C3%A7ada", image: "/manus-storage/mima-counterbalance_b3f1d9e5.png" },
        ],
      }}
    />
  );
}
