"use client";

import { useState, useRef, useEffect, useId } from "react";
import { ChevronDown } from "lucide-react";

interface SelectProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly string[];
  placeholder?: string;
  icon?: React.ReactNode;
  label: string;
}

export default function Select({
  id,
  value,
  onChange,
  options,
  placeholder,
  icon,
  label,
}: SelectProps) {
  const [open, setOpen] = useState(false);
  const [focusedIdx, setFocusedIdx] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const autoId = useId();
  const triggerId = id ?? autoId;
  const listId = `${triggerId}-list`;

  // Close on outside click / focus loss
  useEffect(() => {
    if (!open) return;
    const handler = (e: MouseEvent | FocusEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
        setFocusedIdx(-1);
      }
    };
    document.addEventListener("mousedown", handler);
    document.addEventListener("focusin", handler);
    return () => {
      document.removeEventListener("mousedown", handler);
      document.removeEventListener("focusin", handler);
    };
  }, [open]);

  // Scroll focused option into view
  useEffect(() => {
    if (!open || focusedIdx < 0 || !listRef.current) return;
    const el = listRef.current.children[focusedIdx] as HTMLElement | undefined;
    el?.scrollIntoView({ block: "nearest" });
  }, [focusedIdx, open]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const count = options.length;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (!open) { setOpen(true); setFocusedIdx(0); return; }
      setFocusedIdx((i) => Math.min(i + 1, count - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusedIdx((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      if (!open) { setOpen(true); setFocusedIdx(0); return; }
      if (focusedIdx >= 0) { onChange(options[focusedIdx]); setOpen(false); setFocusedIdx(-1); }
    } else if (e.key === "Escape") {
      setOpen(false);
      setFocusedIdx(-1);
    } else if (e.key === "Tab") {
      setOpen(false);
      setFocusedIdx(-1);
    }
  };

  const displayValue = value && value !== options[0] ? value : (placeholder ?? options[0]);
  const isPlaceholder = !value || value === options[0];

  return (
    <div ref={containerRef} className="relative flex-1">
      <label htmlFor={triggerId} className="sr-only">{label}</label>

      {/* Trigger button */}
      <button
        type="button"
        id={triggerId}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={label}
        onKeyDown={handleKeyDown}
        onClick={() => { setOpen((v) => !v); setFocusedIdx(open ? -1 : 0); }}
        className="flex w-full cursor-pointer items-center gap-2 rounded-xl bg-eden-cream/60 py-3.5 pl-11 pr-9 text-left font-body text-sm transition-colors hover:bg-eden-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-eden-terracotta sm:rounded-full sm:bg-transparent sm:hover:bg-eden-cream/60"
      >
        <span className={isPlaceholder ? "text-eden-brown-light" : "text-eden-brown"}>
          {displayValue}
        </span>
      </button>

      {/* Icon (search / pin) */}
      {icon && (
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-eden-green" aria-hidden="true">
          {icon}
        </span>
      )}

      {/* Chevron */}
      <ChevronDown
        size={18}
        className={`pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-eden-brown-light transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        aria-hidden="true"
      />

      {/* Dropdown panel */}
      {open && (
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          aria-label={label}
          className="absolute left-0 top-[calc(100%+6px)] z-50 max-h-64 w-full min-w-[14rem] overflow-y-auto rounded-2xl border border-eden-cream-dark bg-white py-1.5 shadow-xl ring-1 ring-black/5"
        >
          {options.map((opt, idx) => {
            const isSelected = opt === value;
            const isFocused = idx === focusedIdx;
            return (
              <li
                key={opt}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setFocusedIdx(idx)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  onChange(opt);
                  setOpen(false);
                  setFocusedIdx(-1);
                }}
                className={`mx-1.5 flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 font-body text-sm transition-colors
                  ${isFocused ? "bg-eden-green-pale text-eden-green-deep" : "text-eden-brown"}
                  ${isSelected ? "font-semibold text-eden-green-deep" : ""}
                `}
              >
                {isSelected && (
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-eden-green" aria-hidden="true" />
                )}
                {!isSelected && <span className="h-1.5 w-1.5 shrink-0" aria-hidden="true" />}
                {opt}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
