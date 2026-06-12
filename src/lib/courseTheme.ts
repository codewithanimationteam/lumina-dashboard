export interface CourseTheme {
  from: string;
  to: string;
  category: string;
}

const themes: Record<string, CourseTheme> = {
  Atom: { from: "#7C3AED", to: "#A855F7", category: "Frontend" },
  Braces: { from: "#0891B2", to: "#22D3EE", category: "Languages" },
  Sparkles: { from: "#D97706", to: "#FBBF24", category: "Design" },
  Database: { from: "#059669", to: "#34D399", category: "Backend" },
};

const fallback: CourseTheme = { from: "#7C3AED", to: "#A855F7", category: "Course" };

export function getCourseTheme(iconName: string): CourseTheme {
  return themes[iconName] ?? fallback;
}
