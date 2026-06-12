import { Atom, Braces, Sparkles, Database, BookOpen, type LucideIcon } from "lucide-react";

const icons: Record<string, LucideIcon> = {
  Atom,
  Braces,
  Sparkles,
  Database,
};

export default function DynamicIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = icons[name] ?? BookOpen;
  return <Icon className={className} strokeWidth={1.75} aria-hidden />;
}
