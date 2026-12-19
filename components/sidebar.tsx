
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BarChart3,
  LayoutDashboard,
  Users,
  ChartNoAxesCombined,
  FileText,
  Sparkles,
  Settings,
  X,
  LogOut
} from "lucide-react";

const links = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/analytics", label: "Analytics", icon: ChartNoAxesCombined },
  { href: "/customers", label: "Customers", icon: Users },
  { href: "/reports", label: "Reports", icon: FileText },
  { href: "/assistant", label: "AI Assistant", icon: Sparkles },
  { href: "/settings", label: "Settings", icon: Settings }
];

export default function Sidebar({
  open,
  onClose
}: {
  open: boolean;
  onClose: () => void;
}) {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST"
      });

      if (!response.ok) {
        alert("Unable to log out. Please try again.");
        return;
      }

      router.replace("/login");
      router.refresh();
    } catch {
      alert("Something went wrong while logging out.");
    }
  }

  return (
    <>
      {open && (
        <button
          aria-label="Close navigation overlay"
          className="sidebar-overlay"
          onClick={onClose}
        />
      )}

      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">
            <BarChart3 size={21} />
          </div>
          <div>
            <strong>Pulse<span>board</span></strong>
            <small>BUSINESS INTELLIGENCE</small>
          </div>
          <button
            className="icon-button mobile-close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={19} />
          </button>
        </div>

        <div className="workspace-label">WORKSPACE</div>

        <nav className="nav-list">
          {links.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);

            return (
              <Link
                key={href}
                href={href}
                onClick={onClose}
                className={`nav-link ${active ? "active" : ""}`}
              >
                <Icon size={18} strokeWidth={1.8} />
                <span>{label}</span>
                {label === "AI Assistant" && (
                  <span className="new-pill">AI</span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-bottom" style={{ paddingBottom: "20px", overflowY: "auto" }}>
          <div className="help-card">
            <div className="help-icon">
              <Sparkles size={17} />
            </div>
            <strong>Need an insight?</strong>
            <p>
              Ask your AI assistant to explore your business data.
            </p>
            <Link href="/assistant" onClick={onClose}>
              Open assistant <span>→</span>
            </Link>
          </div>

          <div className="profile-row">
            <div className="avatar">AS</div>
            <div>
              <strong>Alex Smith</strong>
              <small>Workspace admin</small>
            </div>
            <span className="profile-dots">•••</span>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="nav-link"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              width: "100%",
              padding: "12px 16px",
              color: "#dc2626",
              border: "1px solid #fee2e2",
              background: "#fff",
              cursor: "pointer",
              marginTop: "12px",
              borderRadius: "8px",
              flexShrink: 0
            }}
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  );
}
