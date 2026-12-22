"use client";

import { useEffect } from "react";

// Scroll reveal, a reading progress bar, a soft cursor glow on desktop and a
// tap ripple on touch screens. Everything is skipped for reduced motion.
export function PageEffects() {
  useEffect(() => {
    const doc = document;
    const win = window;
    const reduce = win.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups: Array<() => void> = [];
    const on = <K extends keyof WindowEventMap>(
      target: Window | Document,
      type: K,
      handler: (event: WindowEventMap[K]) => void,
      options?: AddEventListenerOptions,
    ) => {
      target.addEventListener(type, handler as EventListener, options);
      cleanups.push(() => target.removeEventListener(type, handler as EventListener, options));
    };
    const addEl = (className: string) => {
      const el = doc.createElement("div");
      el.className = className;
      el.setAttribute("aria-hidden", "true");
      doc.body.appendChild(el);
      cleanups.push(() => el.remove());
      return el;
    };

    const bar = addEl("fx-bar");
    const onScroll = () => {
      const el = doc.scrollingElement ?? doc.documentElement;
      const max = el.scrollHeight - win.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, el.scrollTop / max) : 0})`;
    };
    on(win, "scroll", onScroll, { passive: true });
    onScroll();

    if (!reduce && "IntersectionObserver" in win) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("fx-in");
              entry.target.classList.remove("fx-pending");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
      );
      doc.querySelectorAll("[data-reveal]").forEach((el) => {
        if (el.getBoundingClientRect().top > win.innerHeight) {
          el.classList.add("fx-pending");
          observer.observe(el);
        }
      });
      cleanups.push(() => observer.disconnect());
    }

    if (reduce) {
      return () => cleanups.forEach((fn) => fn());
    }

    const fine = win.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (fine) {
      const glow = addEl("fx-glow");
      const ring = addEl("fx-ring");
      let x = -500;
      let y = -500;
      let gx = x;
      let gy = y;
      let rx = x;
      let ry = y;
      let frame = 0;
      on(doc, "pointermove", (event) => {
        x = event.clientX;
        y = event.clientY;
        glow.style.opacity = "1";
        ring.style.opacity = "1";
        const target = event.target as Element | null;
        ring.classList.toggle("fx-hot", Boolean(target?.closest?.("a, summary, button")));
      });
      on(doc, "pointerleave", () => {
        glow.style.opacity = "0";
        ring.style.opacity = "0";
      });
      const tick = () => {
        gx += (x - gx) * 0.12;
        gy += (y - gy) * 0.12;
        rx += (x - rx) * 0.35;
        ry += (y - ry) * 0.35;
        glow.style.transform = `translate(${gx}px, ${gy}px)`;
        ring.style.transform = `translate(${rx}px, ${ry}px)`;
        frame = win.requestAnimationFrame(tick);
      };
      frame = win.requestAnimationFrame(tick);
      cleanups.push(() => win.cancelAnimationFrame(frame));
    } else {
      on(
        doc,
        "pointerdown",
        (event) => {
          if (event.pointerType === "mouse") return;
          const tap = doc.createElement("div");
          tap.className = "fx-tap";
          tap.setAttribute("aria-hidden", "true");
          tap.style.left = `${event.clientX}px`;
          tap.style.top = `${event.clientY}px`;
          doc.body.appendChild(tap);
          win.setTimeout(() => tap.remove(), 600);
        },
        { passive: true },
      );
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
