"use client";

import { Menu, Search, Bell, ChevronDown } from "lucide-react";

export default function Header({ onMenu }: { onMenu: () => void }) {
  return <header className="topbar">
    <button className="icon-button menu-button" aria-label="Open menu" onClick={onMenu}><Menu size={21} /></button>
    <div className="breadcrumb">Workspace <span>/</span> <strong>Overview</strong></div>
    <div className="topbar-actions">
      <button className="search-shortcut" aria-label="Search"><Search size={16} /><span>Search</span><kbd>⌘ K</kbd></button>
      <button className="icon-button notification-button" aria-label="Notifications"><Bell size={19} /><i /></button>
      <div className="topbar-user"><div className="avatar small-avatar">AS</div><ChevronDown size={15} /></div>
    </div>
  </header>;
}
