"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "./Logo";

const KEY = "nf-splash-v1";

/** Brand-derived splash (v15 §5): the flow mark draws itself, once per session. */
export function SplashScreen() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {
      seen = false;
    }
    if (seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setShow(true);
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => {
      setShow(false);
      try {
        sessionStorage.setItem(KEY, "1");
      } catch {
        /* private mode */
      }
      document.body.style.overflow = "";
    }, 1250);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          className="splash-root"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -18 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={() => setShow(false)}
          aria-hidden="true"
        >
          <Logo size={72} animated />
          <motion.p
            className="splash-word"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            NARRATIVE<span>/FLOW</span>
          </motion.p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
