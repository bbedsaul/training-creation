"use client";

import { useRouter } from "next/navigation";
import { Settings, Bell, Palette, Sparkles, LogOut, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/utils/cn";

type ProfileMenuProps = {
  className?: string;
};

export function ProfileMenu({ className }: ProfileMenuProps) {
  const router = useRouter();

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  };

  const menuItems = [
    {
      label: "Account Settings",
      description: "Update your profile and password",
      icon: Settings,
      href: "/settings",
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      label: "Notifications",
      description: "Manage email and push notifications",
      icon: Bell,
      href: "/settings#notifications",
      color: "text-amber-600",
      bgColor: "bg-amber-100",
    },
    {
      label: "Display Preferences",
      description: "Theme, language, and accessibility",
      icon: Palette,
      href: "/settings#display",
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      label: "AI Settings",
      description: "Configure AI assistant behavior",
      icon: Sparkles,
      href: "/settings#ai",
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
  ];

  return (
    <div className={cn("space-y-3", className)}>
      <Card className="divide-y divide-neutral-100">
        {menuItems.map((item) => (
          <button
            key={item.label}
            onClick={() => router.push(item.href)}
            className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-neutral-50"
          >
            <div
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
                item.bgColor
              )}
            >
              <item.icon className={cn("h-5 w-5", item.color)} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-body font-medium text-navy-900">{item.label}</p>
              <p className="text-small text-neutral-500">{item.description}</p>
            </div>
            <ChevronRight className="h-5 w-5 text-neutral-400" />
          </button>
        ))}
      </Card>

      <Card>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-4 p-4 text-left transition-colors hover:bg-red-50"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-100">
            <LogOut className="h-5 w-5 text-red-600" />
          </div>
          <div className="flex-1">
            <p className="text-body font-medium text-red-600">Sign Out</p>
            <p className="text-small text-neutral-500">Log out of your account</p>
          </div>
        </button>
      </Card>
    </div>
  );
}
