import type { ReactNode } from "react";
import { AppNav } from "./AppNav";
import { SplashScreen } from "./SplashScreen";

export function PageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="shell">
      <SplashScreen />
      <AppNav />
      <div className="shell-main">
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
    </div>
  );
}
