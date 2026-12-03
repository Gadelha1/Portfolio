import type { Project } from "./type";

export const leadsKotlin: Project = {
  slug: "leads-kotlin",
  titulo: "Leads Multiplataforma",
  subtitulo: "Projeto Interdisciplinar · 6º Semestre",
  descricao:
    "Continuidade do gerenciador de leads imobiliários do Projeto Interdisciplinar, agora com front-end e back-end inteiramente em Kotlin. O front-end usa Kotlin Multiplatform com Compose Multiplatform para compartilhar a mesma interface entre Android, Desktop e Web (Wasm), consumindo a API com Ktor Client e organizando o estado com ViewModel e navegação compartilhada. O back-end foi reconstruído em Kotlin com Spring Boot, PostgreSQL, Flyway e Spring Security, com autenticação JWT e login via Google, além de integração MQTT para receber métricas de sensores IoT instalados nos imóveis. O domínio cobre imobiliárias, filiais, equipes, corretores, leads, imóveis e atividades, com testes automatizados e cobertura mínima de 90%. Fiquei responsável pelas entidades Property e Lead no back-end — CRUD, DTOs, mappers, etc. — e pela implementação do front-end multiplataforma, incluindo a lógica de criação e edição de leads, além da filtragem de leads por favoritos, arquivados, e a a criação e edição de imóveis.",
  stack: ["Kotlin", "Compose Multiplatform", "Spring Boot", "PostgreSQL", "Koin"],
  links: {
    frontend: "https://github.com/RudeBoyOne/frontend-leads",
    backend: "https://github.com/RudeBoyOne/backend-leads",
  },
  capitulo: "6º Semestre · Projeto Interdisciplinar",
  dificuldade: 5,
  destaque: false,
  accent: "#7F52FF",
  stats: [
    { label: "Front-end (Compose Multiplatform)", value: 5 },
    { label: "Back-end (Kotlin & Spring)", value: 4 },
    { label: "Banco de Dados (PostgreSQL)", value: 4 },
    { label: "IoT & Segurança (MQTT/JWT)", value: 5 },
  ],
  aprendizados: [
    "Desenvolvimento de aplicação multiplataforma com Kotlin Multiplatform e Compose Multiplatform (Android, Desktop e Web/Wasm);",
    "Consumo de API com Ktor Client e injeção de dependências com Koin;",
    "Back-end em Kotlin com Spring Boot, Spring Security, JWT e OAuth2 Google;",
    "Implementação completa das regras de negócio das entidades Property e Lead.",
  ],
  prints: [
    {
      src: `${import.meta.env.BASE_URL}prints/PI-kotlin/leadsList.png`,
      legenda: "Lista de leads",
    },
    {
      src: `${import.meta.env.BASE_URL}prints/PI-kotlin/leadDetails.png`,
      legenda: "Detalhes do lead",
    },
    {
      src: `${import.meta.env.BASE_URL}prints/PI-kotlin/propertyList.png`,
      legenda: "Lista de imóveis",
    },
  ],
};
