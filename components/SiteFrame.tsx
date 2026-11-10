"use client";

import { Chrome } from "@/components/Chrome";
import { GlassCursor } from "@/components/GlassCursor";
import { NoteDock } from "@/components/Note";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Search } from "@/components/Search";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export function SiteFrame({ children }: { children: ReactNode }) {
  const path = usePathname();
  const home = path === "/";
  if (home) return children;
  return (
    <>
      <ScrollProgress />
      <GlassCursor />
      <Chrome />
      {children}
      <NoteDock />
      <Search />
    </>
  );
}
