import ModeloPageTemplate from "../ModeloPageTemplate";

const PALETRANS_LOGO = "/manus-storage/paletrans-logo_e2242b32.svg";
const BRAND_COLOR = "#003087";

export default function Transpalet() {
  return (
    <ModeloPageTemplate
      data={{
        brand: "Paletrans",
        brandColor: BRAND_COLOR,
        brandLogo: PALETRANS_LOGO,
        brandPath: "/solucoes/paletrans",
        brandLabel: "Soluções Paletrans",
        name: "Transpalet Elétrico PT/PTL",
        subtitle: "Paleteira Elétrica — Operador a Pé",
        badge: "Mais Vendida",
        tagline:
          "A paleteira elétrica Paletrans PT/PTL é a solução mais versátil para movimentação horizontal de paletes — silenciosa, eficiente e com manutenção mínima.",
        description:
          "Transpalet elétrico Paletrans PT/PTL para movimentação horizontal de paletes. Operador a pé, capacidade até 2.000 kg. Representante autorizado SK Empilhadeiras.",
        image: "/manus-storage/paletrans-logo_e2242b32.svg",
        specs: [
          { label: "Capacidade de carga", value: "1.500 a 2.000 kg" },
          { label: "Comprimento dos garfos", value: "1.150mm (padrão)" },
          { label: "Altura de elevação", value: "200mm (nivelamento)" },
          { label: "Velocidade de translação", value: "Até 6 km/h" },
          { label: "Alimentação", value: "Bateria 24V" },
          { label: "Operação", value: "Operador a pé (timão)" },
          { label: "Uso", value: "Interno (pisos regulares)" },
          { label: "Manutenção", value: "Mínima — sem transmissão mecânica" },
        ],
        benefits: [
          "Silenciosa e sem emissões — ideal para uso em supermercados, farmácias e ambientes limpos",
          "Operação simples — qualquer colaborador opera com treinamento mínimo",
          "Baixo custo de manutenção — motor elétrico com poucos componentes mecânicos",
          "Bateria de longa duração — um turno completo com uma carga",
          "Compacta — manobra em corredores estreitos e docas apertadas",
          "Linha completa Paletrans: PT (básica) e PTL (com plataforma para operador)",
        ],
        applications: [
          "Supermercados e varejo",
          "Farmácias e drogarias",
          "Indústria alimentícia",
          "Docas e recebimento",
          "Câmaras frigoríficas",
          "Armazéns de pequeno porte",
          "Operações de cross-docking",
        ],
        relatedModels: [
          { name: "Retrátil PR i-series", path: "/modelos/paletrans/retratil" },
          { name: "Patolada PX/TMe", path: "/modelos/paletrans/patolada" },
          { name: "Contrabalançada PC/TE", path: "/modelos/paletrans/contrabalancada" },
          { name: "Equipamentos Manuais TM", path: "/modelos/paletrans/manual" },
        ],
      }}
    />
  );
}
