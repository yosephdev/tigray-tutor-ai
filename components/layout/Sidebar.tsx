"use client";

import Link from "@/components/LocaleLink";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAuth } from "@/components/auth/AuthProvider";
import {
  LayoutDashboard,
  MessageSquare,
  BookOpen,
  ClipboardList,
  TrendingUp,
  Upload,
  Bookmark,
  User,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

const iconMap: Record<string, any> = {
  LayoutDashboard,
  MessageSquare,
  BookOpen,
  ClipboardList,
  TrendingUp,
  Upload,
  Bookmark,
  User,
  Settings,
};

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();
  const { user, signOut } = useAuth();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "relative flex flex-col border-r border-emerald-900 bg-[#082f2a] text-white shadow-2xl shadow-emerald-950/10 transition-all duration-300",
        collapsed ? "w-16" : "w-64",
        className
      )}
    >
      {/* Logo */}
      <div className="flex h-[4.5rem] items-center border-b border-white/10 px-4">
        <Link href="/dashboard" className="flex items-center gap-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-400 to-cyan-500 text-sm font-black text-emerald-950 shadow-lg shadow-emerald-950/20" lang="ti" aria-hidden>ት</span>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-lg font-black leading-tight text-white">
                {siteConfig.shortName}
              </span>
              <span className="text-xs text-emerald-100/55">
                by {siteConfig.organization}
              </span>
            </div>
          )}
        </Link>
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 py-4">
        <nav className="space-y-6 px-2">
          {siteConfig.sidebarNav.map((section) => (
            <div key={section.title}>
              {!collapsed && (
                <h4 className="mb-2 px-2 text-[11px] font-bold uppercase tracking-[.18em] text-emerald-100/45">
                  {section.title}
                </h4>
              )}
              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = iconMap[item.icon] || BookOpen;
                  const isActive = pathname === item.href;

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex min-h-10 items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all",
                        isActive
                          ? "bg-emerald-300 text-emerald-950 shadow-sm"
                          : "text-emerald-50/65 hover:bg-white/10 hover:text-white"
                      )}
                      title={collapsed ? item.title : undefined}
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </ScrollArea>

      {/* User section */}
      <div className="border-t border-white/10 p-4">
        {!collapsed && user && (
          <div className="mb-3 truncate rounded-xl bg-white/[.06] p-3 text-sm">
            <p className="truncate font-semibold text-white">{user.email}</p>
            <p className="text-xs text-emerald-100/55">Student</p>
          </div>
        )}
        <Button
          variant="ghost"
          size={collapsed ? "icon" : "default"}
          onClick={() => signOut()}
          className={cn("w-full text-emerald-100/70 hover:bg-red-500/15 hover:text-red-200", collapsed ? "justify-center" : "justify-start")}
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && <span className="ml-2">Sign Out</span>}
        </Button>
      </div>

      {/* Collapse toggle */}
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-24 h-7 w-7 rounded-full border border-emerald-200 bg-white text-emerald-800 shadow-md hover:bg-emerald-50 dark:bg-emerald-950 dark:text-emerald-200"
      >
        {collapsed ? (
          <ChevronRight className="h-3 w-3" />
        ) : (
          <ChevronLeft className="h-3 w-3" />
        )}
      </Button>
    </aside>
  );
}
