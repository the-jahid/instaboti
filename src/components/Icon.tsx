import {
  BookOpen,
  Bot,
  Briefcase,
  CalendarCheck,
  ChartColumn,
  GraduationCap,
  House,
  Inbox,
  Languages,
  MessagesSquare,
  Plane,
  Reply,
  Scissors,
  ShoppingBag,
  Stethoscope,
  Store,
  Users,
  Utensils,
  Webhook,
  Zap,
  type LucideIcon,
} from "lucide-react";

const icons: Record<string, LucideIcon> = {
  BookOpen,
  Bot,
  Briefcase,
  CalendarCheck,
  ChartColumn,
  GraduationCap,
  House,
  Inbox,
  Languages,
  MessagesSquare,
  Plane,
  Reply,
  Scissors,
  ShoppingBag,
  Stethoscope,
  Store,
  Users,
  Utensils,
  Webhook,
  Zap,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Component = icons[name] ?? Bot;
  return <Component className={className} aria-hidden="true" />;
}
