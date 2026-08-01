import { getAchievementsBySkill } from "./achievements";

export interface SkillGroup {
  id: string;
  title: string;
  skills: string[];
}

// Группировка задаёт структуру страницы "Компетенции".
// Подтверждающие достижения подтягиваются автоматически по совпадению строки skill.
export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "systems",
    title: "Системы и сети",
    skills: [
      "Linux",
      "Windows",
      "Windows Active Directory",
      "Linux administration",
      "Networking",
      "Routing",
      "Switching",
      "TCP/IP",
      "DNS",
      "HTTP/HTTPS",
      "OSI model"
    ]
  },
  {
    id: "dev",
    title: "Разработка и инструменты",
    skills: ["Python", "Python scripting", "Backend development", "Docker", "Git", "SQL", "Bash", "Algorithms"]
  },
  {
    id: "security-domains",
    title: "Направления ИБ",
    skills: [
      "AI Security",
      "SOC",
      "SIEM",
      "Splunk",
      "ELK",
      "Suricata",
      "Falcongaze",
      "OSINT",
      "Cryptography",
      "Blockchain analysis",
      "Digital Forensics",
      "Web Security",
      "Threat analysis"
    ]
  },
  {
    id: "frameworks",
    title: "Модели и фреймворки анализа угроз",
    skills: ["MITRE ATT&CK", "Cyber Kill Chain", "OWASP Top 10"]
  },
  {
    id: "practice",
    title: "Blue Team / Red Team",
    skills: [
      "Blue Team",
      "Red Team",
      "Pentesting",
      "CTF",
      "Vulnerability assessment",
      "Network traffic analysis"
    ]
  },
  {
    id: "tooling",
    title: "Инструменты пентеста",
    skills: ["Kali Linux", "Metasploit", "Burp Suite", "Wireshark", "Nmap"]
  }
];

export interface SkillWithEvidence {
  name: string;
  confirmedCount: number;
}

export function getSkillEvidence(skill: string): SkillWithEvidence {
  return {
    name: skill,
    confirmedCount: getAchievementsBySkill(skill).length
  };
}
