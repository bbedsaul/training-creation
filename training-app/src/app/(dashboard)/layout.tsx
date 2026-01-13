"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { BottomNav } from "@/components/layout/BottomNav";
import { DesktopSidebar } from "@/components/layout/DesktopSidebar";
import { SideMenu } from "@/components/layout/SideMenu";
import { MobileHeader } from "@/components/layout/MobileHeader";
import { HeaderActionButton } from "@/components/layout/HeaderActionButton";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Desktop Sidebar */}
      <DesktopSidebar />

      {/* Mobile Side Menu */}
      <SideMenu
        isOpen={isSideMenuOpen}
        onClose={() => setIsSideMenuOpen(false)}
      />

      {/* Main Content */}
      <div className="md:pl-64">
        {/* Mobile Header */}
        <div className="md:hidden">
          <MobileHeader
            title="Training Authoring"
            leftAction={
              <HeaderActionButton
                icon={Menu}
                onClick={() => setIsSideMenuOpen(true)}
                label="Open menu"
              />
            }
          />
        </div>

        {/* Page Content */}
        <main className="min-h-[calc(100vh-3.5rem)] pb-20 md:min-h-screen md:pb-0">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
