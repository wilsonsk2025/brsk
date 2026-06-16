import ModeloPageTemplate from "../ModeloPageTemplate";

const PALETRANS_LOGO = "/manus-storage/paletrans-logo_e2242b32.svg";
const BRAND_COLOR = "#003087";

export default function Retratil() {
  return (
    <ModeloPageTemplate
      data={{
        brand: "Paletrans",
        brandColor: BRAND_COLOR,
        brandLogo: PALETRANS_LOGO,
        brandPath: "/solucoes/paletrans",
        brandLabel: "Soluções Paletrans",
        name: "Retrátil PR i-series",
        subtitle: "Reach Truck — Corredor Estreito",
        badge: "Alto Rendimento",
        tagline:
          "A empilhadeira retrátil Paletrans PR i-series é a escolha certa para armazenagem vertical intensiva em corredores de 2,5m — com elevação de até 9.500mm e controle preciso.",
        description:
          "Empilhadeira retrátil Paletrans PR i-series para armazenagem vertical em corredores estreitos. Elevação até 9.500mm, capacidade até 2.500 kg. Representante autorizado SK Empilhadeiras.",
        image: "/manus-storage/paletrans-logo_e2242b32.svg",
        specs: [
          { label: "Largura de corredor", value: "A partir de 2,5m" },
          { label: "Altura de elevação", value: "Até 9.500mm" },
          { label: "Capacidade de carga", value: "1.200 a 2.500 kg" },
          { label: "Mastro", value: "Triplex com visibilidade livre" },
          { label: "Alimentação", value: "Bateria 48V" },
          { label: "Operação", value: "Operador sentado ou em pé" },
          { label: "Controle", value: "Joystick multifuncional" },
          { label: "Série", value: "i-series (geração mais recente)" },
        ],
        benefits: [
          "Corredor de 2,5m — 30% mais estreito que contrabalançada convencional",
          "Elevação até 9.500mm — aproveitamento total do pé-direito do galpão",
          "Mastro triplex com visibilidade livre — operador vê a carga em qualquer altura",
          "Joystick multifuncional — controle preciso de todos os movimentos com uma mão",
          "Série i-series: tecnologia de última geração, maior eficiência energética",
          "Manutenção programada Paletrans — peças disponíveis em todo o Brasil",
          "Suporte técnico SK: assistência especializada na sua região",
        ],
        applications: [
          "Armazéns logísticos",
          "Centros de distribuição",
          "Indústria geral",
          "Atacadistas e distribuidores",
          "Operações de alto giro",
          "Câmaras frigoríficas",
          "Armazenagem vertical intensiva",
        ],
        relatedModels: [
          { name: "Transpalet PT/PTL", path: "/modelos/paletrans/transpalet" },
          { name: "Patolada PX/TMe", path: "/modelos/paletrans/patolada" },
          { name: "Contrabalançada PC/TE", path: "/modelos/paletrans/contrabalancada" },
          { name: "Equipamentos Manuais TM", path: "/modelos/paletrans/manual" },
        ],
      }}
    />
  );
}
