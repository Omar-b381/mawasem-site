import type { ReactNode } from "react";
import "./globals.css";

// Minimal root layout (next-intl pattern): <html>/<body> are rendered
// by src/app/[locale]/layout.tsx so lang/dir follow the locale.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
