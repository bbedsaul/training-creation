"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  BookOpen,
  Sparkles,
  Database,
  User,
  Settings,
  HelpCircle,
  LogOut,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { Avatar } from "@/components/ui/Avatar";
import { useAuth } from "@/providers/AuthProvider";
import { signOut } from "@/lib/supabase/auth";

type MenuItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

const mainMenuItems: MenuItem[] = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/trainings", label: "Trainings", icon: BookOpen },
  { href: "/ai", label: "AI Generate", icon: Sparkles },
  { href: "/knowledge", label: "Knowledge Base", icon: Database },
];

const secondaryMenuItems: MenuItem[] = [
  { href: "/profile", label: "Profile", icon: User },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/help", label: "Help & Support", icon: HelpCircle },
];

export function DesktopSidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-neutral-200 bg-white md:flex">
      {/* Logo */}
      <div className="flex h-14 items-center border-b border-neutral-200 px-4">
        <span className="text-h3 text-navy-900">Training Authoring</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4">
        <div className="space-y-1">
          {mainMenuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 transition-colors",
                isActive(item.href)
                  ? "bg-primary/10 text-primary"
                  : "text-neutral-700 hover:bg-neutral-100"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-body font-medium">{item.label}</span>
            </Link>
          ))}
        </div>

        <div className="my-4 border-t border-neutral-200" />

        <div className="space-y-1">
          {secondaryMenuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2 transition-colors",
                isActive(item.href)
                  ? "bg-primary/10 text-primary"
                  : "text-neutral-700 hover:bg-neutral-100"
              )}
            >
              <item.icon className="h-5 w-5" />
              <span className="text-body font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* User Section */}
      {user && (
        <div className="border-t border-neutral-200 p-4">
          <div className="mb-3 flex items-center gap-3">
            <Avatar src={user.avatar_url} name={user.name} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-small font-medium text-navy-900">
                {user.name}
              </p>
              <p className="truncate text-caption text-neutral-400">
                {user.email}
              </p>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-red-600 transition-colors hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            <span className="text-small font-medium">Sign out</span>
          </button>
        </div>
      )}
    </aside>
  );
}
