// Pages carry Miller indices (crystal-plane notation) as their small mono labels.
export const PAGES = [
  { href: "/work", label: "Work", miller: "(100)", hint: "Every project, numbers as they are" },
  { href: "/code", label: "Code", miller: "(110)", hint: "LeetCode and GitHub, live" },
  { href: "/lab", label: "Lab", miller: "(111)", hint: "Heat a crystal until it melts" },
  { href: "/me", label: "Me", miller: "(200)", hint: "The person behind the face" },
  { href: "/resume", label: "Resume", miller: "(210)", hint: "Experience, education, skills" },
  { href: "/contact", label: "Contact", miller: "(211)", hint: "Say hello" },
] as const;

export const pageBy = (href: string) => PAGES.find((p) => p.href === href)!;
