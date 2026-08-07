import {
  Briefcase,
  ClipboardList,
  FileText,
  LayoutDashboard,
  Settings,
  Sparkles,
  User,
  MessageSquare,
  Award,
  CreditCard,
  Users,
  HelpCircle,
  Bell,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: string;
  icon: LucideIcon;
  exact?: boolean;
}

export const primaryNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, exact: true },
  { label: "Inbox", href: "/student/inbox", icon: MessageSquare },
  { label: "Offers", href: "/student/offers", icon: Award },
  { label: "Notifications", href: "/student/notifications", icon: Bell },
  { label: "1-to-1 Mentors", href: "/student/mentors", icon: Users },
  { label: "Doubt Clearing", href: "/student/doubt-clearing", icon: HelpCircle },
  { label: "Career Assistant", href: "/student/assistant", icon: Sparkles },
  { label: "Jobs", href: "/student/jobs", icon: Briefcase },
  { label: "Applications", href: "/student/applications", icon: ClipboardList },
  { label: "Resume Builder", href: "/student/resumes", icon: FileText },
  { label: "Billing & Receipts", href: "/student/billing", icon: CreditCard },
];

export const secondaryNav: NavItem[] = [
  { label: "Profile", href: "/student/profile", icon: User, exact: true },
  { label: "Settings", href: "/settings", icon: Settings, exact: true },
];

export const mobileBottomNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard, exact: true },
  { label: "Inbox", href: "/student/inbox", icon: MessageSquare },
  { label: "Offers", href: "/student/offers", icon: Award },
  { label: "Notifications", href: "/student/notifications", icon: Bell },
];
