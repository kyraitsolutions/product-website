"use client";

import { Popover } from "radix-ui";
import { Check, ChevronDown, Search } from "lucide-react";
import { useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import { inputClass } from "./field";

export type SelectOption = { value: string; label: string; hint?: string; icon?: ReactNode };

/**
 * The site's one dropdown (same behaviour as the dashboard's KyraCombobox):
 * - search appears automatically above 3 options
 * - full keyboard support: arrows, Home/End, Enter, Esc, type to search
 * - opens below or above the trigger, whichever fits; same width as the trigger, so it works on phones
 * - a hidden input carries the value, so it works inside a normal <form>
 */
export function SelectField({
  id,
  name,
  value,
  onChange,
  options,
  placeholder = "Select…",
  searchPlaceholder = "Search…",
  required,
  invalid,
  className,
  triggerClassName,
  renderValue,
  minPanelWidth = 220,
  ariaLabel,
}: {
  id?: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  searchPlaceholder?: string;
  required?: boolean;
  invalid?: boolean;
  className?: string;
  triggerClassName?: string;
  /** Custom text in the closed trigger (e.g. just a dial code). */
  renderValue?: (option: SelectOption) => ReactNode;
  /** The open list is at least this wide (px), e.g. when the trigger is narrow but names are long. */
  minPanelWidth?: number;
  /** Name for screen readers when there is no visible <label for={id}>. */
  ariaLabel?: string;
}) {
  const autoId = useId();
  const listId = `${id ?? autoId}-list`;
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const searchable = options.length > 3;

  const selected = options.find((o) => o.value === value);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter((o) => `${o.label} ${o.hint ?? ""}`.toLowerCase().includes(q));
  }, [options, query]);

  function openChange(next: boolean) {
    setOpen(next);
    if (next) {
      setQuery("");
      const index = Math.max(0, options.findIndex((o) => o.value === value));
      setActive(index);
      requestAnimationFrame(() => scrollToIndex(index));
    }
  }

  function scrollToIndex(index: number) {
    listRef.current?.querySelector<HTMLElement>(`[data-index="${index}"]`)?.scrollIntoView({ block: "nearest" });
  }

  function choose(option: SelectOption) {
    onChange(option.value);
    setOpen(false);
  }

  function onKeyDown(e: KeyboardEvent) {
    if (!filtered.length) return;
    const move = (index: number) => {
      e.preventDefault();
      setActive(index);
      scrollToIndex(index);
    };
    if (e.key === "ArrowDown") move(Math.min(active + 1, filtered.length - 1));
    else if (e.key === "ArrowUp") move(Math.max(active - 1, 0));
    else if (e.key === "Home") move(0);
    else if (e.key === "End") move(filtered.length - 1);
    else if (e.key === "Enter") {
      e.preventDefault();
      const option = filtered[active];
      if (option) choose(option);
    }
  }

  return (
    <div className={cn("relative", className)}>
      {name && <input type="hidden" name={name} value={value} />}
      <Popover.Root open={open} onOpenChange={openChange}>
        <Popover.Trigger asChild>
          <button
            id={id}
            type="button"
            role="combobox"
            aria-label={ariaLabel}
            aria-expanded={open}
            aria-controls={open ? listId : undefined}
            aria-haspopup="listbox"
            aria-invalid={invalid || undefined}
            aria-required={required || undefined}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                e.preventDefault();
                openChange(true);
              }
            }}
            className={cn(inputClass, "flex items-center justify-between gap-2 text-left", triggerClassName)}
          >
            <span className={cn("flex min-w-0 items-center gap-2 truncate", !selected && "text-ky-text-secondary")}>
              {selected ? (renderValue ? renderValue(selected) : (
                <>
                  {selected.icon}
                  <span className="truncate">{selected.label}</span>
                </>
              )) : placeholder}
            </span>
            <ChevronDown
              aria-hidden
              className={cn("size-4 shrink-0 text-ky-text-secondary transition-transform duration-200", open && "rotate-180")}
            />
          </button>
        </Popover.Trigger>
        <Popover.Portal>
          <Popover.Content
            align="start"
            sideOffset={6}
            collisionPadding={12}
            onKeyDown={onKeyDown}
            style={{ "--panel-min": `${minPanelWidth}px` } as React.CSSProperties}
            onOpenAutoFocus={(e) => {
              if (!searchable) {
                e.preventDefault();
                listRef.current?.focus();
              }
            }}
            className="ky-pop z-[60] flex max-h-[min(var(--radix-popover-content-available-height),340px)] w-[max(var(--radix-popover-trigger-width),var(--panel-min))] max-w-[calc(100vw-24px)] flex-col overflow-hidden rounded-xl border border-ky-border bg-ky-bg-surface-raised shadow-ky-xl"
          >
            {searchable && (
              <div className="flex items-center gap-2 border-b border-ky-border px-3">
                <Search aria-hidden className="size-4 shrink-0 text-ky-text-secondary" />
                <input
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  placeholder={searchPlaceholder}
                  aria-label={searchPlaceholder}
                  aria-controls={listId}
                  aria-activedescendant={filtered[active] ? `${listId}-${active}` : undefined}
                  className="h-11 w-full bg-transparent text-sm text-ky-text outline-none placeholder:text-ky-text-secondary"
                />
              </div>
            )}
            <ul
              ref={listRef}
              id={listId}
              role="listbox"
              tabIndex={-1}
              aria-activedescendant={filtered[active] ? `${listId}-${active}` : undefined}
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-1.5 outline-none"
            >
              {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-ky-text-secondary">No matches</li>}
              {filtered.map((option, index) => {
                const isSelected = option.value === value;
                return (
                  <li
                    key={option.value}
                    id={`${listId}-${index}`}
                    data-index={index}
                    role="option"
                    aria-selected={isSelected}
                    onPointerMove={() => setActive(index)}
                    onClick={() => choose(option)}
                    className={cn(
                      "flex min-h-10 cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-ky-text transition-colors",
                      index === active && "bg-ky-bg-surface-sunken",
                      isSelected && "font-medium text-ky-primary-text",
                    )}
                  >
                    {option.icon}
                    <span className="min-w-0 flex-1 truncate">{option.label}</span>
                    {option.hint && <span className="shrink-0 text-xs text-ky-text-secondary">{option.hint}</span>}
                    <Check aria-hidden className={cn("size-4 shrink-0", isSelected ? "opacity-100" : "opacity-0")} />
                  </li>
                );
              })}
            </ul>
          </Popover.Content>
        </Popover.Portal>
      </Popover.Root>
    </div>
  );
}
