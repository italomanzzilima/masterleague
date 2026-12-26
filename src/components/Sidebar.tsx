"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  LayoutGrid,
  Calendar,
  Shield,
  Trophy,
  Layers,
  Gamepad2,
} from "lucide-react";

interface SidebarProps {
  masterLeaguesCount?: number;
}

export function Sidebar({ masterLeaguesCount = 3 }: SidebarProps) {
  const pathname = usePathname();

  const workspaceNav = [
    { name: "Home", href: "/", icon: Home },
    { name: "Dashboard", href: "/dashboard", icon: LayoutGrid },
    { name: "Seasons", href: "/seasons", icon: Calendar },
    { name: "Clubs", href: "/clubs", icon: Shield },
    { name: "Trophies", href: "/trophies", icon: Trophy },
  ];

  const collectionNav = [
    {
      name: "Master Leagues",
      href: "/master-leagues",
      icon: Layers,
      count: masterLeaguesCount,
    },
  ];

  return (
    <aside className="hidden md:flex w-64 bg-[#0d111d] border-r border-[#1a2035] text-slate-300 flex-col justify-between shrink-0 min-h-screen p-4 select-none">
      <div className="space-y-6">
        {/* Logo */}
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="w-9 h-9 rounded-xl bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Shield className="w-5 h-5 text-white fill-white/20" />
          </div>
          <div>
            <h1 className="font-bold text-white tracking-tight leading-none text-base">
              Master League
            </h1>
            <span className="text-[10px] uppercase tracking-wider font-semibold text-indigo-400/80">
              Career Archive
            </span>
          </div>
        </div>

        {/* Workspace section */}
        <div className="space-y-1">
          <p className="px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            Workspace
          </p>
          <nav className="space-y-1 pt-1">
            {workspaceNav.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[#252352] text-purple-300 font-semibold shadow-inner"
                      : "text-slate-400 hover:text-slate-200 hover:bg-[#151b2e]"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? "text-purple-300" : "text-slate-400"
                    }`}
                  />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Collection section */}
        <div className="space-y-1">
          <p className="px-3 text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
            Collection
          </p>
          <nav className="space-y-1 pt-1">
            {collectionNav.map((item) => {
              const isActive = pathname?.startsWith(item.href);
              const Icon = item.icon;

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[#252352] text-purple-300 font-semibold"
                      : "text-slate-400 hover:text-slate-200 hover:bg-[#151b2e]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4 text-slate-400" />
                    <span>{item.name}</span>
                  </div>
                  <span className="text-xs bg-[#1b233d] text-slate-400 font-semibold px-2 py-0.5 rounded-md">
                    {String(item.count).padStart(2, "0")}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Bottom PES card */}
      <div className="p-3.5 bg-[#141a2e]/80 border border-[#1e2640] rounded-2xl flex items-center gap-3">
        <div className="p-2.5 rounded-xl bg-[#1d2645] text-indigo-400">
          <Gamepad2 className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-white leading-tight">PES 2021</h4>
          <p className="text-[11px] text-slate-400">Personal career archive</p>
        </div>
      </div>
    </aside>
  );
}
