import type { ReactNode } from "react";
import { AppNav } from "./AppNav";

export function PageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <AppNav />
      <main>{children}</main>
      <footer className="site-footer">
        <span>Narrative Flow</span>
        <span>Evidence before narrative</span>
        <span>Data as of 19 Jul 2026</span>
      </footer>
    </div>
  );
}
