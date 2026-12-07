"use client";

import { useRef, useState, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";

type Props = {
  summary: ReactNode;
  children: ReactNode;
  defaultOpen?: boolean;
  className?: string;
  buttonClassName?: string;
  panelClassName?: string;
  chevronSize?: number;
};

export default function Collapsible({
  summary,
  children,
  defaultOpen = false,
  className = "",
  buttonClassName = "",
  panelClassName = "",
  chevronSize = 20,
}: Props) {
  const [open, setOpen] = useState(defaultOpen);
  const rootRef = useRef<HTMLDivElement>(null);

  function toggle() {
    const next = !open;
    setOpen(next);
    if (next) {
      // animation khatam hone ke baad, nearest scroll container ko halka scroll karo
      window.setTimeout(() => {
        rootRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }, 320);
    }
  }

  return (
    <div ref={rootRef} className={className}>
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        className={`flex w-full cursor-pointer items-center justify-between gap-3 text-left ${buttonClassName}`}
      >
        <span className="flex items-center gap-3">{summary}</span>
        <ChevronRight
          size={chevronSize}
          className={`shrink-0 text-neutral-500 transition-transform duration-300 ${
            open ? "rotate-90" : ""
          }`}
        />
      </button>

      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden" inert={!open}>
          <div className={panelClassName}>{children}</div>
        </div>
      </div>
    </div>
  );
}
