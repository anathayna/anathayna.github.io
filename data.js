/* =========================================================
   Conteúdo do portfólio — edite aqui para atualizar o site.
   ========================================================= */

const PROFILE = {
  name: "Ana Thayna França",
  role: "Mobile Developer @ TotalPass",
  location: "São Paulo, Brasil",
  avatar: "https://avatars.githubusercontent.com/u/35973778",
  birthday: "1995/10/11",
  links: {
    linkedin: "https://www.linkedin.com/in/anathaynafranca",
    github: "https://github.com/anathayna",
    twitter: "https://twitter.com/anadehavaiana",
    instagram: "https://instagram.com/anadehavaiana/",
    spotify: "https://open.spotify.com/user/22prktxbbzv476kqemxclmwri",
    telegram: "https://telegram.me/anadehavaiana",
  },
};

const EXPERIENCE = [
  {
    company: "TotalPass Brasil",
    role: "Mobile Developer Pleno",
    period: "fev 2025 – atual",
    stack: ["Flutter", "Dart", "BFF", "Rive", "Datadog"],
    summary:
      "Desenvolvo de ponta a ponta o app em Flutter, usado por mais de 2 milhões de usuários ativos: contratos com back-end e BFF, implementação, métricas, release e monitoramento. Mais de 80 entregas em produção, com foco em engajamento e retenção.",
    highlights: [
      "Integração com o GymRats via OAuth (deeplink + tela de consentimento)",
      "Gamificação: missões, conquistas e compartilhamento com Rive, validada em teste A/B",
      "Pix Automático: onboarding, autorização, status, sucesso e erro",
      "Segurança e antifraude: 2FA via WhatsApp, identificação de dispositivo e validação de identidade",
      "Android Live Updates: notificações de aula em tempo real com métricas no Datadog",
      "Code review automático com IA no CI",
    ],
  },
  {
    company: "enjoei",
    role: "iOS Developer Pleno",
    period: "jul 2022 – fev 2025",
    stack: ["Swift", "MVVM", "Clean Architecture", "Firebase", "Lottie"],
    summary:
      "Refatoração e redesign completo do checkout para mais de 180 mil usuários ativos, além de análises de impacto, métricas, documentação técnica e publicação na App Store com CI/CD.",
    highlights: [
      "Novo fluxo de avaliações de ponta a ponta",
      "Novos filtros e breadcrumb da busca na nova árvore de categorias",
      "Animações com Lottie no projeto de cashback",
      "Monitoramento de rollout e crashes com Firebase Crashlytics",
    ],
  },
  {
    company: "enjoei",
    role: "iOS Developer Júnior",
    period: "dez 2020 – jul 2022",
    stack: ["Swift", "GraphQL (Apollo)"],
    summary: "Chat do app, métricas de busca com GraphQL e redesign de fluxos centrais.",
    highlights: [
      "Chat com polling para mensagens em tempo real",
      "Seções “Em Alta” e “Últimas Pesquisas” da busca",
      "Fluxo de devolução de produtos, reduzindo chamados de suporte",
      "Comitê de diversidade e inclusão",
    ],
  },
  {
    company: "enjoei",
    role: "iOS Developer Intern",
    period: "fev 2020 – dez 2020",
    stack: ["Swift", "XCTest", "Snapshot tests"],
    summary: "Interfaces, rede e regras de negócio em Swift; fluxo de logística; testes unitários e de snapshot.",
    highlights: [],
  },
  {
    company: "Sesc · Suzano/Ecofuturo · TomTom",
    role: "Estágio e aprendizagem",
    period: "2017 – 2020",
    stack: ["Suporte de TI", "Projetos sociais", "Inglês"],
    summary:
      "Suporte de TI e infraestrutura no Sesc 24 de Maio, projetos sociais e de leitura no Instituto Ecofuturo e meu primeiro emprego na TomTom, com comunicação diária em inglês.",
    highlights: [],
  },
];

const PROJECTS = [
  { name: "TotalPass × GymRats", tag: "Flutter", desc: "Conexão e autorização via OAuth no app, com deeplink e tela de consentimento, engajando milhares de usuários.", tech: ["OAuth", "Deeplink", "Flutter"] },
  { name: "Gamificação TotalPass", tag: "Flutter", desc: "Telas de missões, conquistas e compartilhamento com animações Rive e impacto positivo validado em teste A/B.", tech: ["Rive", "A/B test"] },
  { name: "Pix Automático", tag: "Flutter", desc: "Fluxo completo no app: onboarding, autorização, status, sucesso e erro.", tech: ["Pagamentos", "BFF"] },
  { name: "Checkout enjoei", tag: "Swift", desc: "Refatoração e redesign completo do checkout para uma base de mais de 180 mil usuários ativos.", tech: ["Swift", "MVVM"] },
  { name: "Avaliações enjoei", tag: "Swift", desc: "Novo fluxo de avaliações de ponta a ponta, ajudando compradores a encontrar bons vendedores.", tech: ["Swift", "Firebase"] },
  { name: "TCC · Discurso de ódio em memes", tag: "IA", desc: "Identificação de discurso de ódio em memes com aprendizado multimodal (imagem + texto).", tech: ["ML", "Multimodal"] },
  { name: "Simulação COVID-19", tag: "Python", desc: "Simulação da propagação da COVID-19 com Pygame (Projeto Integrador VI).", tech: ["Python", "Pygame"] },
  { name: "Jogo de geografia brasileira", tag: "C", desc: "Jogo educacional 2D para ensinar geografia brasileira, inspirado em Carmen Sandiego.", tech: ["C", "Allegro 5"] },
  { name: "Cartagena", tag: "C#", desc: "Jogo de tabuleiro Cartagena com jogador automatizado.", tech: ["C#", "IA de jogo"] },
];

const EXTENSIONS = [
  { name: "Flutter", icon: "devicon-flutter-plain", by: "dart-lang", desc: "Apps multiplataforma usados por milhões", color: "#42a5f5" },
  { name: "Dart", icon: "devicon-dart-plain", by: "dart-lang", desc: "Linguagem principal no dia a dia", color: "#00b4ab" },
  { name: "Swift", icon: "devicon-swift-plain", by: "apple", desc: "iOS nativo · UIKit · MVVM · Clean Arch", color: "#f05138" },
  { name: "Kotlin", icon: "devicon-kotlin-plain", by: "jetbrains", desc: "Android nativo (Live Updates)", color: "#a97bff" },
  { name: "REST & BFF", by: "back-end", desc: "Contratos de API e BFF", color: "#e8c07d" },
  { name: "Firebase", icon: "devicon-firebase-plain", by: "google", desc: "Analytics, métricas e Crashlytics", color: "#ffca28" },
  { name: "Datadog", icon: "devicon-datadog-plain", by: "datadog", desc: "Monitoramento em produção", color: "#9e6bdc" },
  { name: "CI/CD", icon: "devicon-githubactions-plain", by: "devops", desc: "Pipelines e releases nas lojas", color: "#4fc1ff" },
  { name: "Rive & Lottie", by: "motion", desc: "Animações que engajam", color: "#ff5a87" },
  { name: "Claude Code & MCPs", icon: "devicon-claude-plain", by: "ia", desc: "IA no fluxo de dev, com olhar crítico", color: "#d97757" },
];
