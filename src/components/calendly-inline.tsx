"use client";

import { useEffect, useRef } from "react";

type Calendly = { initInlineWidget: (o: { url: string; parentElement: HTMLElement }) => void };
const SCRIPT = "https://assets.calendly.com/assets/external/widget.js";

/** Calendly's official inline embed; works on client-side navigation too. */
export function CalendlyInline({ url, className }: { url: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const start = () => {
      const calendly = (window as unknown as { Calendly?: Calendly }).Calendly;
      if (!calendly) return;
      el.innerHTML = "";
      calendly.initInlineWidget({ url, parentElement: el });
    };
    let script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT}"]`);
    if ((window as unknown as { Calendly?: Calendly }).Calendly) start();
    else {
      if (!script) {
        script = document.createElement("script");
        script.src = SCRIPT;
        script.async = true;
        document.body.appendChild(script);
      }
      script.addEventListener("load", start);
    }
    return () => { script?.removeEventListener("load", start); el.innerHTML = ""; };
  }, [url]);

  return <div ref={ref} className={className} />;
}
