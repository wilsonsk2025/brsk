import ModeloPageTemplate from "../ModeloPageTemplate";

const MIMA_LOGO = "/manus-storage/mima-logo_9e3b0a3c.png";
const BRAND_COLOR = "#C8102E";

export default function Multidirecional() {
  return (
    <ModeloPageTemplate
      data={{
        brand: "MiMA",
        brandColor: BRAND_COLOR,
        brandLogo: MIMA_LOGO,
        brandPath: "/solucoes/mima",
        brandLabel: "Soluções MiMA",
        name: "Multidirecional",
        subtitle: "Side Loader / 4-Way Forklift",
        badge: "Cargas Longas",
        tagline:
          "Movimentação em 4 direções para cargas longas — perfis metálicos, tubos, madeiras e chapas. Opera em corredores estreitos onde empilhadeiras convencionais não entram.",
        description:
          "Empilhadeira multidirecional MiMA para movimentação de cargas longas em corredores estreitos. Movimentação em 4 direções, ideal para perfis, tubos e madeiras. Distribuidor oficial SK Empilhadeiras.",
        image: "/manus-storage/mima-multidirectional_7a2e1f4b.png",
        specs: [
          { label: "Largura de corredor", value: "A partir de 1,8m" },
          { label: "Altura de elevação", value: "Até 8.000mm" },
          { label: "Capacidade de carga", value: "1.500 a 4.000 kg" },
          { label: "Direções de movimento", value: "4 direções (frente, trás, lateral)" },
          { label: "Comprimento de carga", value: "Até 12m" },
          { label: "Alimentação", value: "Elétrica (bateria)" },
          { label: "Operação", value: "Operador a bordo" },
          { label: "Aplicação", value: "Cargas longas em corredores estreitos" },
        ],
        benefits: [
          "Move cargas longas (tubos, perfis, madeiras) em corredores estreitos sem manobras complexas",
          "4 direções de movimento — entra de frente e sai de lado, eliminando becos sem saída",
          "Elimina necessidade de corredores largos para cargas especiais",
          "Alta capacidade de carga — até 4.000 kg com estabilidade total",
          "Reduz danos às cargas e ao rack — movimentos suaves e controlados",
          "Versátil: opera tanto em ambientes internos quanto externos",
        ],
        applications: [
          "Metalúrgicas",
          "Madeireiras",
          "Indústria de plásticos",
          "Construção civil",
          "Siderúrgicas",
          "Serrarias",
          "Depósitos de materiais longos",
        ],
        relatedModels: [
          { name: "Trilateral VNA", path: "/modelos/mima/trilateral-vna", image: "/manus-storage/mima-narrow-aisle_38bff47d.png" },
          { name: "Articulada", path: "/modelos/mima/articulada", image: "/manus-storage/mima-articulated_d4c8e2a1.png" },
          { name: "Contrabalançada", path: "/modelos/mima/contrabalan%C3%A7ada", image: "/manus-storage/mima-counterbalance_b3f1d9e5.png" },
          { name: "Rebocador", path: "/modelos/mima/rebocador", image: "/manus-storage/mima-tow-tractor_69511ca7.png" },
        ],
      }}
    />
  );
}
