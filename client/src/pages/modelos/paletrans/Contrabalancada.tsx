import ModeloPageTemplate from "../ModeloPageTemplate";

const PALETRANS_LOGO = "/manus-storage/paletrans-logo_e2242b32.svg";
const BRAND_COLOR = "#003087";

export default function Contrabalancada() {
  return (
    <ModeloPageTemplate
      data={{
        brand: "Paletrans",
        brandColor: BRAND_COLOR,
        brandLogo: PALETRANS_LOGO,
        brandPath: "/solucoes/paletrans",
        brandLabel: "Soluções Paletrans",
        name: "Contrabalançada PC/TE",
        subtitle: "Empilhadeira Contrabalançada Elétrica",
        badge: "Uso Geral",
        tagline:
          "A contrabalançada elétrica Paletrans PC/TE é a empilhadeira mais versátil da linha — uso interno e externo, alta capacidade e tecnologia AC para máxima eficiência.",
        description:
          "Empilhadeira contrabalançada elétrica Paletrans PC/TE para uso geral interno e externo. Capacidade até 3.500 kg, tecnologia AC. Representante autorizado SK Empilhadeiras.",
        image: "/manus-storage/paletrans-logo_e2242b32.svg",
        specs: [
          { label: "Capacidade de carga", value: "1.500 a 3.500 kg" },
          { label: "Altura de elevação", value: "Até 6.000mm" },
          { label: "Motor", value: "AC trifásico" },
          { label: "Alimentação", value: "Bateria 48V ou 80V" },
          { label: "Configuração", value: "3 rodas ou 4 rodas" },
          { label: "Uso", value: "Interno e externo" },
          { label: "Raio de giro", value: "A partir de 1.900mm" },
          { label: "Emissões", value: "Zero emissões" },
        ],
        benefits: [
          "Versátil — opera tanto em galpões quanto em pátios externos",
          "Motor AC trifásico — maior eficiência, regeneração de energia na frenagem",
          "Zero emissões — ideal para ambientes fechados e certificações ambientais",
          "Alta capacidade até 3.500 kg — substitui equipamentos a combustão",
          "Versão 3 rodas: raio de giro mínimo para corredores apertados",
          "Versão 4 rodas: estabilidade máxima para cargas pesadas",
          "Suporte técnico SK: manutenção especializada Paletrans na sua região",
        ],
        applications: [
          "Indústria geral",
          "Logística e distribuição",
          "Operações mistas (interno/externo)",
          "Indústria alimentícia",
          "Frigoríficos",
          "Pátios e docas",
          "Operações com cargas pesadas",
        ],
        relatedModels: [
          { name: "Transpalet PT/PTL", path: "/modelos/paletrans/transpalet" },
          { name: "Retrátil PR i-series", path: "/modelos/paletrans/retratil" },
          { name: "Patolada PX/TMe", path: "/modelos/paletrans/patolada" },
          { name: "Equipamentos Manuais TM", path: "/modelos/paletrans/manual" },
        ],
      }}
    />
  );
}
