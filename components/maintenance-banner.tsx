"use client";

import { useEffect, useRef } from "react";
import { Wrench } from "lucide-react";

export const MAINTENANCE_MESSAGE =
  "Our store is currently undergoing scheduled maintenance. Online orders are temporarily unavailable. We apologize for the inconvenience.";
const MAINTENANCE_MESSAGE_SHORT =
  "Store under maintenance. Online orders are temporarily unavailable.";

/**
 * Site-wide maintenance notice shown above the header on every page.
 * `overlay` is used by stores whose header is position: fixed; the banner is
 * then fixed too, and the page and header are pushed down by its height.
 */
export function MaintenanceBanner({ overlay = false }: { overlay?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;
    const update = () => {
      const h = el.offsetHeight;
      root.style.setProperty("--maintenance-banner-h", `${h}px`);
      if (overlay) document.body.style.paddingTop = `${h}px`;
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [overlay]);

  return (
    <div
      ref={ref}
      role="status"
      aria-live="polite"
      className={
        (overlay ? "fixed inset-x-0 top-0 z-[45] " : "relative w-full ") +
        "bg-foreground px-4 py-2.5 text-center text-xs font-medium leading-snug text-background sm:text-sm"
      }
    >
      <p className="mx-auto flex max-w-5xl items-center justify-center gap-2">
        <Wrench className="hidden h-4 w-4 shrink-0 sm:block" aria-hidden="true" />
        <span className="sm:hidden">{MAINTENANCE_MESSAGE_SHORT}</span>
        <span className="hidden sm:inline">{MAINTENANCE_MESSAGE}</span>
      </p>
    </div>
  );
}
