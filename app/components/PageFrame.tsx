import type { ReactNode } from "react";
import { AppNav } from "./AppNav";

export function PageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell">
      <AppNav />
      <main>{children}</main>
      <footer className="site-footer">
        <p>Follow capital.<br />Question the story.</p>
        <div>
          <span>Narrative Flow</span>
          <span>Evidence before narrative</span>
          <span>Data checked 22 Jul 2026</span>
        </div>
      </footer>
    </div>
  );
}
