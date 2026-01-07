"use client";

import { DataProvider } from "@/contexts/data-context";
import { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return <DataProvider>{children}</DataProvider>;
}
