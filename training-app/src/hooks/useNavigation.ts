"use client";

import { useState, useCallback } from "react";

export function useNavigation() {
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);

  const openSideMenu = useCallback(() => {
    setIsSideMenuOpen(true);
  }, []);

  const closeSideMenu = useCallback(() => {
    setIsSideMenuOpen(false);
  }, []);

  const toggleSideMenu = useCallback(() => {
    setIsSideMenuOpen((prev) => !prev);
  }, []);

  return {
    isSideMenuOpen,
    openSideMenu,
    closeSideMenu,
    toggleSideMenu,
  };
}
