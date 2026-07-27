import type { ReactNode } from "react";
import { AppNav } from "./AppNav";

export function PageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <AppNav />
      <main>{children}</main>
      <footer className="site-footer">
        <p>© 2026 Narrative Flow · Evidence before narrative · Data checked 28 Jul 2026</p>
        <span>Research only · Not investment advice</span>
      </footer>
    </div>
  );
}
