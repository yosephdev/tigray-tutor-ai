"use client";

import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/components/auth/AuthProvider";
import {
  Search,
  Bell,
  Menu,
  Wifi,
  WifiOff,
} from "lucide-react";
import { useOffline } from "@/hooks/useOffline";
import { useState } from "react";

interface HeaderProps {
  onMenuClick?: () => void;
  title?: string;
}

export function Header({ onMenuClick, title }: HeaderProps) {
  const { user } = useAuth();
  const { isOnline } = useOffline();
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="sticky top-0 z-40 flex h-[4.5rem] items-center gap-3 border-b border-emerald-900/10 bg-white/80 px-4 shadow-sm shadow-emerald-950/[.03] backdrop-blur-xl dark:border-emerald-100/10 dark:bg-[#07110f]/80 md:px-6">
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="icon"
        className="md:hidden"
        onClick={onMenuClick}
      >
        <Menu className="h-5 w-5" />
        <span className="sr-only">Toggle menu</span>
      </Button>

      {/* Page title */}
      {title && (
        <h1 className="text-lg font-black tracking-tight text-gray-950 dark:text-white md:text-xl">{title}</h1>
      )}

      {/* Search */}
      <div className="hidden flex-1 sm:block md:max-w-sm">
        <div className="relative">
          <Search className="absolute left-3 top-3.5 h-4 w-4 text-emerald-700/60 dark:text-emerald-300/60" />
          <Input
            type="search"
            placeholder="Search lessons..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="border-emerald-900/10 bg-emerald-50/70 pl-9 focus-visible:bg-white dark:border-emerald-100/10 dark:bg-emerald-950/30"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* Connection status */}
        <div
          className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full ${
            isOnline
              ? "border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
              : "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400"
          }`}
        >
          {isOnline ? (
            <>
              <Wifi className="h-3 w-3" />
              <span className="hidden sm:inline">Online</span>
            </>
          ) : (
            <>
              <WifiOff className="h-3 w-3" />
              <span className="hidden sm:inline">Offline</span>
            </>
          )}
        </div>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-primary text-[10px] font-medium text-primary-foreground flex items-center justify-center">
            3
          </span>
          <span className="sr-only">Notifications</span>
        </Button>

        {/* Theme toggle */}
        <ThemeToggle />

        {/* User avatar */}
        {user && (
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-emerald-600 to-cyan-600 text-sm font-black text-white shadow-sm">
            {user.email?.[0].toUpperCase()}
          </div>
        )}
      </div>
    </header>
  );
}
