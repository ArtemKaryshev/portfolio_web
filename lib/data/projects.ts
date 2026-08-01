export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  architecture: string;
  githubUrl?: string;
  docsUrl?: string;
  relatedAchievementIds: string[];
  skills: string[];
  featured: boolean;
}

// TODO: дополнить githubUrl / docsUrl и скриншоты, когда репозитории будут готовы к показу.
export const PROJECTS: Project[] = [
  {
    slug: "bitcoin-privacy-tool",
    title: "Инструмент для анализа приватности транзакций сети Bitcoin",
    tagline: "Зарегистрированная программа для ЭВМ · тема выпускной квалификационной работы",
    description:
      "Инструмент оценивает эффективность методов повышения конфиденциальности транзакций в сети Bitcoin: анализирует on-chain связи, эвристики кластеризации кошельков и эффект таких техник, как CoinJoin, на деанонимизацию через KYC-биржи. Работа доведена от идеи до официальной регистрации РИД, публикации и доклада на конференции.",
    stack: ["Python", "Blockchain APIs", "Data analysis", "Cryptography"],
    architecture:
      "Модульный анализатор: слой загрузки транзакций → эвристики кластеризации адресов → оценка вероятности деанонимизации → отчёт с метриками приватности.",
    relatedAchievementIds: ["ach-001", "ach-003", "ach-004"],
    skills: ["Blockchain analysis", "Cryptography", "Python"],
    featured: true
  },
  {
    slug: "filesystem-analyzer",
    title: "Анализатор файловой системы",
    tagline: "Зарегистрированная программа для ЭВМ",
    description:
      "Инструмент для быстрого анализа файловой системы и ее содержимого.",
    stack: ["Java"],
    architecture:
      "",
    relatedAchievementIds: ["ach-002"],
    skills: ["Java"],
    featured: true
  }
];

export function getProject(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
