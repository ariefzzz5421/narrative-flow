import type { ReactNode } from "react";
import Link from "next/link";
import { AppNav } from "./AppNav";
import { Logo } from "./Logo";
import { SplashScreen } from "./SplashScreen";

export function PageFrame({ children }: { children: ReactNode }) {
  return (
    <div className="shell">
      <SplashScreen />
      <AppNav />
      <div className="shell-main">
        <main>{children}</main>
        <footer className="site-footer">
          <Link className="brand" href="/" aria-label="Narrative Flow home">
            <Logo size={28} />
            <span className="brand-name">
              Narrative<strong>Flow</strong>
            </span>
          </Link>
        </footer>
      </div>
    </div>
  );
}
