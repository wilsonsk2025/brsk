import ModeloPageTemplate from "../ModeloPageTemplate";

const PALETRANS_LOGO = "/manus-storage/paletrans-logo_e2242b32.svg";
const BRAND_COLOR = "#003087";

export default function Patolada() {
  return (
    <ModeloPageTemplate
      data={{
        brand: "Paletrans",
        brandColor: BRAND_COLOR,
        brandLogo: PALETRANS_LOGO,
        brandPath: "/solucoes/paletrans",
        brandLabel: "Soluções Paletrans",
        name: "Patolada PX/TMe",
        subtitle: "Empilhadeira Patolada Elétrica",
        badge: "Compacta",
        tagline:
          "A empilhadeira patolada Paletrans PX/TMe combina compacidade e elevação vertical — perfeita para operações em espaços reduzidos onde retráteis não cabem.",
        description:
          "Empilhadeira patolada elétrica Paletrans PX/TMe para espaços reduzidos. Elevação até 5.400mm, capacidade até 1.500 kg. Representante autorizado SK Empilhadeiras.",
        image: "/manus-storage/paletrans-logo_e2242b32.svg",
        specs: [
          { label: "Capacidade de carga", value: "1.000 a 1.500 kg" },
          { label: "Altura de elevação", value: "1.600mm a 5.400mm" },
          { label: "Largura total", value: "Compacta (menor que retrátil)" },
          { label: "Alimentação", value: "Bateria 24V ou 48V" },
          { label: "Operação", value: "Operador em pé" },
          { label: "Estabilidade", value: "Patas laterais (patolão)" },
          { label: "Uso", value: "Interno (pisos regulares)" },
          { label: "Aplicação", value: "Picking e armazenagem de médio porte" },
        ],
        benefits: [
          "Mais compacta que a retrátil — entra em espaços onde outros equipamentos não conseguem",
          "Patas laterais (patolão) garantem estabilidade sem necessidade de contrapeso",
          "Elevação de 1,6m a 5,4m — cobre a maioria das aplicações de médio porte",
          "Operação em pé — visibilidade total e agilidade no picking",
          "Custo de aquisição menor que retrátil — ROI mais rápido para operações menores",
          "Manutenção simples — peças Paletrans disponíveis em todo o Brasil",
        ],
        applications: [
          "Pequenos e médios armazéns",
          "Operações de picking",
          "Indústria de pequeno porte",
          "Farmácias e drogarias",
          "Supermercados",
          "Operações com altura até 5,4m",
        ],
        relatedModels: [
          { name: "Transpalet PT/PTL", path: "/modelos/paletrans/transpalet" },
          { name: "Retrátil PR i-series", path: "/modelos/paletrans/retratil" },
          { name: "Contrabalançada PC/TE", path: "/modelos/paletrans/contrabalancada" },
          { name: "Equipamentos Manuais TM", path: "/modelos/paletrans/manual" },
        ],
      }}
    />
  );
}
