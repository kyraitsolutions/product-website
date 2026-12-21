"use client";

import Image from "next/image";
import { useEffect } from "react";

import { countries, detectCountry, flagSrc, regionName } from "@/data/countries";
import { cn } from "@/lib/utils";
import { SelectField, type SelectOption } from "./select-field";

/** A 20 × 15 flag. Tiny static PNGs, so they skip the image optimiser and load only when shown. */
export function Flag({ code, className }: { code: string; className?: string }) {
  return (
    <Image
      src={flagSrc(code)}
      alt={`${regionName(code)} flag`}
      width={20}
      height={15}
      unoptimized
      loading="lazy"
      className={cn("h-[15px] w-5 shrink-0 rounded-[2px] object-cover ring-1 ring-black/10", className)}
    />
  );
}

const options: SelectOption[] = countries.map((c) => ({ value: c.code, label: c.name, hint: `+${c.dial}`, icon: <Flag code={c.code} /> }));

/**
 * Country + dial code for a phone field, with flags. On first load it picks the visitor's
 * country (time zone, then browser language); they can change it any time. Search works by
 * country name or code (e.g. "91").
 */
export function PhoneCountrySelect({
  value,
  onChange,
  className,
  autoDetect = true,
}: {
  value: string;
  onChange: (code: string) => void;
  className?: string;
  autoDetect?: boolean;
}) {
  useEffect(() => {
    if (!autoDetect) return;
    const detected = detectCountry(value);
    if (detected !== value) onChange(detected);
    // Only once, on first load; later choices are the visitor's.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SelectField
      value={value}
      onChange={onChange}
      options={options}
      searchPlaceholder="Search country or code"
      ariaLabel="Country code"
      minPanelWidth={300}
      className={cn("w-[124px] shrink-0", className)}
      renderValue={(o) => (
        <span className="flex items-center gap-2 font-medium text-ky-text">
          <Flag code={o.value} />
          {o.hint}
        </span>
      )}
    />
  );
}
