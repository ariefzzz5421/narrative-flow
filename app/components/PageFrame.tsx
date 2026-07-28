import type { ReactNode } from "react";
import { AppNav } from "./AppNav";

export function PageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <AppNav />
      <main>{children}</main>
      <footer className="site-footer">
        <strong aria-label="Narrative Flow">N/F</strong>
        <div>
          <p>© 2026 Narrative Flow · Evidence before narrative</p>
          <span>Data checked 28 Jul 2026 · Research only · Not investment advice</span>
        </div>
        <a href="/vc-leaderboard">Methods &amp; sources</a>
      </footer>
    </div>
  );
}
