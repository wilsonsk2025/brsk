import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";

// Lazy-loaded pages (placeholders until built)
import { lazy, Suspense } from "react";
const Sobre = lazy(() => import("./pages/Sobre"));
const Contato = lazy(() => import("./pages/Contato"));
const Servicos = lazy(() => import("./pages/Servicos"));
const Aluguel = lazy(() => import("./pages/Aluguel"));
const Parceiros = lazy(() => import("./pages/Parceiros"));
const SolucaoPaletrans = lazy(() => import("./pages/solucoes/Paletrans"));
const SolucaoMima = lazy(() => import("./pages/solucoes/Mima"));
const SolucaoA1 = lazy(() => import("./pages/solucoes/A1Lithium"));
const ProdutosPaletransNovos = lazy(() => import("./pages/produtos/PaletransNovos"));
const ProdutosPaletransUsados = lazy(() => import("./pages/produtos/PaletransUsados"));
const ProdutosMima = lazy(() => import("./pages/produtos/Mima"));
const ProdutosA1 = lazy(() => import("./pages/produtos/A1Lithium"));
const ProdutoDetalhe = lazy(() => import("./pages/produtos/ProdutoDetalhe"));
const CalculadoraEspaco = lazy(() => import("./pages/CalculadoraEspaco"));
const CalculadoraLitioGlp = lazy(() => import("./pages/CalculadoraLitioGlp"));
const Downloads = lazy(() => import("./pages/Downloads"));
const FAQ = lazy(() => import("./pages/FAQ"));
const Blog = lazy(() => import("./pages/Blog"));
const AdminLogin = lazy(() => import("./pages/admin/Login"));
const AdminDashboard = lazy(() => import("./pages/admin/Dashboard"));
const AdminProdutos = lazy(() => import("./pages/admin/Produtos"));
const AdminMarcas = lazy(() => import("./pages/admin/Marcas"));
const AdminLeads = lazy(() => import("./pages/admin/Leads"));
const AdminConteudo = lazy(() => import("./pages/admin/Conteudo"));
const AdminUsuarios = lazy(() => import("./pages/admin/Usuarios"));
const AdminDownloads = lazy(() => import("./pages/admin/Downloads"));
const AdminFaq = lazy(() => import("./pages/admin/Faq"));
const TradeIn = lazy(() => import("./pages/TradeIn"));

// Modelos MiMA
const ModeloMimaTrilateral = lazy(() => import("./pages/modelos/mima/TrilateralVNA"));
const ModeloMimaMultidirecional = lazy(() => import("./pages/modelos/mima/Multidirecional"));
const ModeloMimaArticulada = lazy(() => import("./pages/modelos/mima/Articulada"));
const ModeloMimaContrabalancada = lazy(() => import("./pages/modelos/mima/Contrabalancada"));
const ModeloMimaRebocador = lazy(() => import("./pages/modelos/mima/Rebocador"));

// Modelos Paletrans
const ModeloPaletransTranspalet = lazy(() => import("./pages/modelos/paletrans/Transpalet"));
const ModeloPaletransRetratil = lazy(() => import("./pages/modelos/paletrans/Retratil"));
const ModeloPaletransPatolada = lazy(() => import("./pages/modelos/paletrans/Patolada"));
const ModeloPaletransContrabalancada = lazy(() => import("./pages/modelos/paletrans/Contrabalancada"));
const ModeloPaletransManual = lazy(() => import("./pages/modelos/paletrans/Manual"));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-3 border-[#D32F2F] border-t-transparent rounded-full animate-spin" />
        <span className="text-gray-400 text-sm">Carregando...</span>
      </div>
    </div>
  );
}

function Router() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Switch>
        {/* Public */}
        <Route path="/" component={Home} />
        <Route path="/sobre" component={Sobre} />
        <Route path="/contato" component={Contato} />
        <Route path="/servicos" component={Servicos} />
        <Route path="/aluguel" component={Aluguel} />
        <Route path="/trade-in" component={TradeIn} />
        <Route path="/parceiros" component={Parceiros} />

        {/* Soluções por marca */}
        <Route path="/solucoes/paletrans" component={SolucaoPaletrans} />
        <Route path="/solucoes/mima" component={SolucaoMima} />
        <Route path="/solucoes/a1-lithium" component={SolucaoA1} />

        {/* Produtos */}
        <Route path="/produtos/paletrans/novos" component={ProdutosPaletransNovos} />
        <Route path="/produtos/paletrans/usados" component={ProdutosPaletransUsados} />
        <Route path="/produtos/mima" component={ProdutosMima} />
        <Route path="/produtos/a1-lithium" component={ProdutosA1} />
        <Route path="/produtos/:slug" component={ProdutoDetalhe} />
        <Route path="/produtos/:brand/:slug" component={ProdutoDetalhe} />

        {/* Ferramentas */}
        <Route path="/calculadora-espaco" component={CalculadoraEspaco} />
        <Route path="/calculadora-litio-glp" component={CalculadoraLitioGlp} />
        <Route path="/downloads" component={Downloads} />
        <Route path="/faq" component={FAQ} />
        <Route path="/blog" component={Blog} />

        {/* Admin */}
        <Route path="/admin/login" component={AdminLogin} />
        <Route path="/admin" component={AdminDashboard} />
        <Route path="/admin/produtos" component={AdminProdutos} />
        <Route path="/admin/marcas" component={AdminMarcas} />
        <Route path="/admin/leads" component={AdminLeads} />
        <Route path="/admin/conteudo" component={AdminConteudo} />
        <Route path="/admin/usuarios" component={AdminUsuarios} />
        <Route path="/admin/downloads" component={AdminDownloads} />
        <Route path="/admin/faq" component={AdminFaq} />

        {/* Modelos MiMA */}
        <Route path="/modelos/mima/trilateral-vna" component={ModeloMimaTrilateral} />
        <Route path="/modelos/mima/multidirecional" component={ModeloMimaMultidirecional} />
        <Route path="/modelos/mima/articulada" component={ModeloMimaArticulada} />
        <Route path="/modelos/mima/contrabalancada" component={ModeloMimaContrabalancada} />
        <Route path="/modelos/mima/rebocador" component={ModeloMimaRebocador} />

        {/* Modelos Paletrans */}
        <Route path="/modelos/paletrans/transpalet" component={ModeloPaletransTranspalet} />
        <Route path="/modelos/paletrans/retratil" component={ModeloPaletransRetratil} />
        <Route path="/modelos/paletrans/patolada" component={ModeloPaletransPatolada} />
        <Route path="/modelos/paletrans/contrabalancada" component={ModeloPaletransContrabalancada} />
        <Route path="/modelos/paletrans/manual" component={ModeloPaletransManual} />

        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
