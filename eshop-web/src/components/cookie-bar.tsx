"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { buttonStyles } from "./ui/button";

const KEY = "cookie-consent";
export const OPEN_COOKIE_SETTINGS = "open-cookie-settings";

export type CookieConsent = { necessary: true; analytics: boolean; marketing: boolean; date: string };

export function getCookieConsent(): CookieConsent | null {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as CookieConsent) : null;
  } catch {
    return null;
  }
}

export function CookieBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setVisible(getCookieConsent() === null), 800);
    const open = () => setVisible(true);
    window.addEventListener(OPEN_COOKIE_SETTINGS, open);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener(OPEN_COOKIE_SETTINGS, open);
    };
  }, []);

  function save(all: boolean) {
    const consent: CookieConsent = { necessary: true, analytics: all, marketing: all, date: new Date().toISOString() };
    try {
      localStorage.setItem(KEY, JSON.stringify(consent));
    } catch {}
    window.dispatchEvent(new CustomEvent("cookie-consent-change", { detail: consent }));
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-live="polite"
          aria-label="Nastavení cookies"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-xl sm:inset-x-auto sm:left-5 sm:mx-0 sm:max-w-md rounded-3xl border border-line bg-card/90 p-5 shadow-2xl shadow-black/10 backdrop-blur-xl sm:bottom-5 sm:p-6"
        >
          <p className="text-[15px] font-semibold">Cookies</p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            Nezbytné cookies potřebujeme, aby web fungoval. Analytické a marketingové použijeme jen s vaším souhlasem.{" "}
            <Link href="/cookies" className="text-accent-ink underline underline-offset-2">
              Více o cookies
            </Link>
          </p>
          <div className="mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <button type="button" onClick={() => save(false)} className={`${buttonStyles.secondary} h-10 px-5 text-sm`}>
              Jen nezbytné
            </button>
            <button type="button" onClick={() => save(true)} className={`${buttonStyles.primary} h-10 px-5 text-sm`}>
              Přijmout vše
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CookieSettingsButton({ className = "" }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_COOKIE_SETTINGS))}>
      Nastavení cookies
    </button>
  );
}
