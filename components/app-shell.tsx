
"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "@/components/sidebar";
import Header from "@/components/header";

export default function AppShell({ children }: { children: React.ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Show only the login page, without dashboard navigation.
  if (pathname === "/login") {
    return <>{children}</>;
  }

  return (
    <div className="app-shell">
      <Sidebar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
      />

      <div className="main-column">
        <Header onMenu={() => setMenuOpen(true)} />

        <main className="main-content">{children}</main>

        <footer className="footer">
          © 2026 Pulseboard Analytics
          <span>Demo workspace · Sample data</span>
        </footer>
      </div>
    </div>
  );
}
