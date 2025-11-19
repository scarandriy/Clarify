"use client";

import { usePathname } from "next/navigation";
import { ChevronDown, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const pageTitles: Record<string, string> = {
  "/": "Dashboard",
  "/profile": "My Profile",
  "/messages": "Messages",
};

export function Header() {
  const pathname = usePathname();
  const pageTitle = pageTitles[pathname] || "Dashboard";

  return (
    <header className="fixed top-0 left-64 right-0 z-20 flex h-16 items-center justify-between border-b border-border bg-background px-8">
      <h1 className="text-2xl font-semibold">{pageTitle}</h1>
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-muted">
          <User className="h-5 w-5" />
        </div>
        <span className="text-base font-medium">Andrii Shramenko</span>
        <ChevronDown className="h-5 w-5 text-muted-foreground" />
      </div>
    </header>
  );
}

