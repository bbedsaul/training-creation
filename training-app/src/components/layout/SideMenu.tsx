"use client";

import { useEffect } from "react";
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
  X,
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

type SideMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function SideMenu({ isOpen, onClose }: SideMenuProps) {
  const pathname = usePathname();
  const { user } = useAuth();

  // Close menu on route change
  useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  // Prevent scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleSignOut = async () => {
    await signOut();
    onClose();
  };

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-black/50 transition-opacity",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Menu Panel */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 transform bg-white shadow-elevated transition-transform",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header */}
        <div className="flex h-14 items-center justify-between border-b border-neutral-200 px-4">
          <span className="text-h3 text-navy-900">Menu</span>
          <button
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full text-neutral-700 hover:bg-neutral-100"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* User Info */}
        {user && (
          <div className="border-b border-neutral-200 p-4">
            <div className="flex items-center gap-3">
              <Avatar src={user.avatar_url} name={user.name} size="lg" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-body font-medium text-navy-900">
                  {user.name}
                </p>
                <p className="truncate text-small text-neutral-400">
                  {user.email}
                </p>
              </div>
            </div>
          </div>
        )}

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

        {/* Sign Out */}
        <div className="border-t border-neutral-200 p-4">
          <button
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-red-600 transition-colors hover:bg-red-50"
          >
            <LogOut className="h-5 w-5" />
            <span className="text-body font-medium">Sign out</span>
          </button>
        </div>
      </div>
    </>
  );
}
