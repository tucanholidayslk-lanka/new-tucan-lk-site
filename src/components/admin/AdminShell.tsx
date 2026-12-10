"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const NAV_ITEMS = [
  { href: "/admin", icon: "📊", label: "Dashboard" },
  { href: "/admin/packages", icon: "📦", label: "Tour Packages" },
  { href: "/admin/destinations", icon: "🌏", label: "Destinations" },
  { href: "/admin/departures", icon: "🗓️", label: "Group Calendar" },
  { href: "/admin/enquiries", icon: "📬", label: "Enquiries" },
  { href: "/admin/media", icon: "🖼️", label: "Media Library" },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/auth", { method: "DELETE" });
    } finally {
      router.replace("/admin/login");
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 text-toucan-charcoal flex flex-col">
      {/* Top Admin Navigation Header */}
      <header className="bg-toucan-charcoal text-white border-b-4 border-toucan-yellow sticky top-0 z-40 shadow-lg">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between py-3 lg:h-20 gap-3">
            <Link
              href="/admin"
              className="flex items-center gap-3 shrink-0 group hover:opacity-95 transition-opacity"
            >
              <div className="w-10 h-10 rounded-xl bg-toucan-yellow text-toucan-charcoal flex items-center justify-center font-black text-lg shadow-sm">
                T
              </div>
              <div className="flex flex-col">
                <span className="text-base font-black tracking-tight text-white leading-none">
                  Operations Portal
                </span>
                <span className="text-[11px] text-toucan-yellow font-bold uppercase tracking-wider mt-1">
                  Tucan Holidays • Colombo &amp; London
                </span>
              </div>
            </Link>

            <nav className="flex flex-wrap items-center gap-1 sm:gap-2 text-xs sm:text-sm font-bold">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-3 py-2 rounded-xl text-gray-200 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-1.5"
                >
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              ))}
              <Link
                href="/"
                target="_blank"
                className="ml-1 px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-all flex items-center gap-1.5 border border-white/20 shadow-sm"
              >
                <span>Public Site</span>
                <span className="text-[10px]">↗</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="px-3.5 py-2 rounded-xl bg-red-500/20 hover:bg-red-500/35 text-red-100 text-xs font-bold transition-all border border-red-400/30 cursor-pointer disabled:opacity-50"
              >
                {loggingOut ? "Signing out..." : "🔒 Log Out"}
              </button>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1 pb-16">{children}</main>

      <footer className="bg-white border-t border-gray-200 py-6 px-4 text-xs text-gray-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© 2027 Tucan Holidays (Colombo &amp; London). Internal Operations Portal.</p>
          <div className="flex flex-wrap gap-4">
            {NAV_ITEMS.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-toucan-charcoal underline">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
