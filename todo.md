# SK Empilhadeiras - TODO

## Design System & Base
- [ ] Configurar paleta de cores premium (vermelho SK #D32F2F, dark #0b0f19, verde #10b981)
- [ ] Configurar tipografia (Inter/Space Grotesk para títulos, JetBrains Mono para dados técnicos)
- [ ] Configurar CSS global, variáveis e animações
- [ ] Adicionar fontes via Google Fonts CDN

## Banco de Dados & Schema
- [ ] Criar tabela `brands` (marcas: Paletrans, MiMA, A1 Lithium)
- [ ] Criar tabela `products` (produtos com marca, imagens, ficha técnica, PDF)
- [ ] Criar tabela `leads` (formulário de contato/geração de leads)
- [ ] Criar tabela `site_content` (conteúdos editáveis pelo admin)
- [ ] Executar migrações no banco

## Componentes Globais
- [ ] TopBar com parceiros e telefone
- [ ] Header/Navbar fixo com logo SK, menu responsivo e CTAs
- [ ] Menu mobile com drawer
- [ ] Footer completo (5 colunas, links, WhatsApp, e-mail, endereço Jundiaí)
- [ ] Botão flutuante WhatsApp
- [ ] SEO component (meta tags por página)

## Home Page
- [ ] Hero cinematográfico com imagem industrial, título, subtítulo e CTAs
- [ ] Card slider de equipamentos (Elétrica SK / Trilateral MiMA VNA)
- [ ] Seção Trade-In (card flutuante verde + branco)
- [ ] Seção de métricas (350+ máquinas, 120+ clientes, 15+ anos, 600km)
- [ ] Seção parceiros estratégicos (Paletrans, MiMA, A1 Lithium com logos)
- [ ] Seção das 3 soluções (Venda, Aluguel, Serviços Técnicos)

## Páginas Institucionais
- [ ] Página Sobre (história, diferenciais, valores, tabela comparativa)
- [ ] Página Serviços (manutenção preventiva, corretiva, peças, suporte, Trade-In)
- [ ] Página Parceiros (Paletrans, MiMA, A1 Lithium - páginas institucionais de cada marca)
- [ ] Página Contato (formulário de lead + mapa + dados de contato)
- [ ] Página Blog (estrutura preparada, sem posts iniciais)

## Catálogo de Produtos
- [ ] Página de listagem por marca (Paletrans Novos/Usados, MiMA, A1 Lithium)
- [ ] Página individual de produto (galeria, ficha técnica, download de lâmina, CTA WhatsApp)
- [ ] Rota dinâmica /produtos/:marca/:slug

## Calculadoras
- [ ] Calculadora de Espaço (sliders de galpão, seleção de equipamento, resultado de posições)
- [ ] Calculadora Lítio vs GLP (comparativo de custos, ROI, produtividade)

## Painel Administrativo
- [ ] Login protegido (apenas admin)
- [ ] Dashboard admin com visão geral
- [ ] CRUD de produtos (criar, editar, remover, upload de imagens e PDF)
- [ ] CRUD de marcas
- [ ] Visualização de leads recebidos
- [ ] Edição de conteúdos do site (métricas, textos editáveis)

## Integrações & Leads
- [ ] Formulário de contato com validação
- [ ] Notificação automática ao proprietário a cada novo lead
- [ ] CTAs WhatsApp em todas as páginas comerciais
- [ ] Integração WhatsApp flutuante

## SEO & Responsividade
- [ ] Meta tags individuais por página
- [ ] Design mobile-first validado
- [ ] Open Graph tags para compartilhamento social

## Implementado nesta sessão
- [x] Carrossel de equipamentos em destaque dinâmico na Home Page (alimentado pelo banco de dados)
- [x] Seção de Recursos com degustação e captura de leads na Home (ResourcesLeadSection)
- [x] Painel admin para gerenciar produtos em destaque (toggle featured, upload imagem, CRUD completo)
- [x] Header: texto "SK EMPILHADEIRAS" em preto 14px, span vazio removido
- [x] Logos dos parceiros aumentados em 30% na Home Page
- [x] Footer: logo SK branco com fundo preto aplicado, item "Paletrans Usados" removido

## Solicitações desta sessão
- [x] Todos os links de recursos (calculadoras, downloads) redirecionam para degustação com formulário de captura antes do acesso completo
- [x] Página de login/autenticação para o painel admin (/admin/login)
- [x] Remover "Paletrans Usados" da grade de produtos; adicionar apenas "Usados" como último item
- [x] Formulário de contato: adicionar seleção de assunto (pré-definidos + campo livre)

## Admin - Acesso e Gestão
- [x] Promover conta do proprietário (OWNER) para role admin no banco de dados
- [x] Link discreto de acesso ao admin na Home Page (visível apenas para admins logados ou no footer)
- [x] Funcionalidade de convidar admins por e-mail dentro do painel admin

## Cadastro via Data Sheet (PDF)
- [ ] Cadastro de produtos via upload de PDF (data sheet) com extração automática de dados via LLM
- [ ] Manter modo de inserção manual para produtos usados ou sem lâmina técnica

## Melhorias de Specs e Soluções
- [x] Lógica de range de specs: exibir "X mm a Y mm" para elevação e "X kg a Y kg" para capacidade nas páginas de produtos
- [x] Componente SpecsBadges.tsx e utilitário specsUtils.ts integrados em todas as listagens e detalhe de produto
- [x] Página Soluções Paletrans completa (linha de produtos, diferenciais, CTA)
- [x] Página Soluções MiMA completa (VNA, trilaterais, corredores estreitos)
- [x] Página Soluções A1 Lithium completa (baterias lítio, comparativo, benefícios)

## Formulário de Cotação Rápida

- [x] Tabela `quotations` no banco de dados (nome, empresa, telefone, email, marca, tipo_equipamento, mensagem, created_at)
- [x] Rota tRPC `quotations.create` (publicProcedure) com validação zod
- [x] Componente `QuickQuoteForm` reutilizável com prop `defaultBrand` e cores por marca
- [x] Notificação ao owner via `notifyOwner` ao receber nova cotação
- [x] Integrar `QuickQuoteForm` ao final da página Soluções Paletrans (defaultBrand="Paletrans")
- [x] Integrar `QuickQuoteForm` ao final da página Soluções MiMA (defaultBrand="MiMA")

## Modal de Contato Contextual e Páginas de Modelo

- [x] Componente `ContactModal` global com formulário pré-preenchido (produto, marca, intenção) e botão WhatsApp
- [x] Páginas individuais para modelos MiMA: Trilateral VNA, Multidirecional, Articulada, Contrabalançada, Rebocador
- [x] Páginas individuais para modelos Paletrans: Transpaletes, Retráteis, Patoladas, Contrabalançadas, Manuais
- [x] Botões Ver Detalhes + Solicitar Cotação nos cards de produto das páginas de Soluções
- [x] Registrar rotas das páginas de modelo no App.tsx

## Admin: Downloads, FAQ e Marcas Dinâmicas

- [ ] Tabela `downloads` no banco (título, categoria, url, tamanho, marca, ativo)
- [ ] Tabela `faqs` no banco (pergunta, resposta, categoria, ordem, ativo)
- [ ] Tabela `brands` dinâmica com suporte a novas marcas pelo admin
- [ ] Rotas tRPC: downloads.list/create/update/delete
- [ ] Rotas tRPC: faqs.list/create/update/delete
- [ ] Rotas tRPC: brands.list/create/delete
- [ ] Página admin de Downloads com CRUD e upload de arquivo
- [ ] Página admin de FAQ com CRUD e reordenação
- [ ] Campo de marca no admin de produtos: combobox com marcas do banco + opção de criar nova
- [ ] Página pública de Downloads consumindo dados do banco
- [ ] Página pública de FAQ consumindo dados do banco
