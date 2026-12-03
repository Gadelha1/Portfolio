import type { Project } from "./type";

export const leadsKotlin: Project = {
  slug: "leads-kotlin",
  titulo: "Leads Multiplataforma",
  subtitulo: "Projeto Interdisciplinar · 6º Semestre",
  descricao:
    "Continuidade do gerenciador de leads imobiliários do Projeto Interdisciplinar, agora com front-end e back-end inteiramente em Kotlin. O front-end usa Kotlin Multiplatform com Compose Multiplatform para compartilhar a mesma interface entre Android, Desktop e Web (Wasm), consumindo a API com Ktor Client e organizando o estado com ViewModel e navegação compartilhada. O back-end foi reconstruído em Kotlin com Spring Boot, PostgreSQL, Flyway e Spring Security, com autenticação JWT e login via Google, além de integração MQTT para receber métricas de sensores IoT instalados nos imóveis. O domínio cobre imobiliárias, filiais, equipes, corretores, leads, imóveis e atividades, com testes automatizados e cobertura mínima de 90%. Fiquei responsável pelas entidades Property e Lead no back-end — CRUD, DTOs, mappers, busca por título e inferência da imobiliária a partir do corretor — e pelas telas correspondentes no front-end.",
  stack: ["Kotlin", "Compose Multiplatform", "Spring Boot", "PostgreSQL", "Ktor", "MQTT", "Docker"],
  links: {
    github: "https://github.com/RudeBoyOne/frontend-leads",
    backend: "https://github.com/RudeBoyOne/backend-leads",
  },
  capitulo: "6º Semestre · Projeto Interdisciplinar",
  dificuldade: 5,
  destaque: false,
  accent: "#7F52FF",
  stats: [
    { label: "Front-end (Compose Multiplatform)", value: 4 },
    { label: "Back-end (Kotlin & Spring)", value: 4 },
    { label: "Banco de Dados (PostgreSQL)", value: 4 },
    { label: "IoT & Segurança (MQTT/JWT)", value: 4 },
  ],
  aprendizados: [
    "Desenvolvimento de aplicação multiplataforma com Kotlin Multiplatform e Compose Multiplatform (Android, Desktop e Web/Wasm);",
    "Consumo de API com Ktor Client e injeção de dependências com Koin;",
    "Back-end em Kotlin com Spring Boot, Spring Security, JWT e OAuth2 Google;",
    "Modelagem de domínio com PostgreSQL e Flyway, com testes usando Testcontainers;",
    "Integração com sensores IoT via MQTT;",
    "Regras de negócio das entidades Property e Lead, incluindo busca por título e inferência da imobiliária pelo corretor.",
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
