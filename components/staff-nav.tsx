"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "@/lib/auth-actions";
import { LogOut } from "lucide-react";

const LINKS = [
  { href: "/admin", label: "Admin" },
  { href: "/cashier", label: "Cashier" },
  { href: "/kitchen", label: "Kitchen" },
  { href: "/bar", label: "Bar" },
  { href: "/owner", label: "Owner" },
  { href: "/analytics", label: "Analytics" },
  { href: "/inventory", label: "Inventory" },
  { href: "/menu-management", label: "Menu" },
];

export default function StaffNav({ role, email }: { role?: string; email?: string }) {
  const pathname = usePathname();

  return (
    <nav className="bg-[#0f0a02] border-b border-[#c39c4b]/20 px-4 py-3 flex items-center gap-1 overflow-x-auto sticky top-0 z-50">
      <span className="font-serif text-[#c39c4b] font-bold tracking-widest text-sm mr-4 whitespace-nowrap">
        HASSET
      </span>
      {LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={`px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
            pathname?.startsWith(link.href)
              ? "bg-[#c39c4b] text-[#060308]"
              : "text-[#e8d9b5]/60 hover:bg-[#c39c4b]/10 hover:text-[#e8d9b5]"
          }`}
        >
          {link.label}
        </Link>
      ))}
      <div className="flex-1" />
      <span className="text-[#e8d9b5]/30 text-xs whitespace-nowrap hidden sm:inline">
        {email} · {role}
      </span>
      <form action={signOut}>
        <button
          type="submit"
          className="p-2 text-[#e8d9b5]/50 hover:text-[#e8d9b5] hover:bg-[#c39c4b]/10 rounded-md transition-colors"
          title="Sign out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </form>
    </nav>
  );
}
