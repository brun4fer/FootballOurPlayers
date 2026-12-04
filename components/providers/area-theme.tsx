"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function AreaTheme() {
  const pathname = usePathname();
  useEffect(() => {
    const path = pathname === "/login" ? new URLSearchParams(window.location.search).get("next") || pathname : pathname;
    const area = path.startsWith("/gps/training") ? "training"
      : path.startsWith("/gps/players") || path.startsWith("/players") ? "our-players"
      : path.startsWith("/gps/teams") || path.startsWith("/teams") ? "our-team" : null;
    try {
      if (area) sessionStorage.setItem("ecosystem-area", area);
      document.documentElement.dataset.area = area || sessionStorage.getItem("ecosystem-area") || "our-team";
    } catch { document.documentElement.dataset.area = area || "our-team"; }
  }, [pathname]);
  return null;
}
