"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { WhatsappIcon } from "@/components/brand/social-icons";
import { ButtonLink } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/booking";

const DAYS = ["Today", "Tomorrow", "Later this week", "Next week"];
const TIMES = ["Morning", "Afternoon", "Evening"];

export type BookingGroup = { label: string; items: string[] };

/** Writes the WhatsApp message for the guest. Nothing is stored or sent here. */
export function BookingComposer({
  groups,
  whatsapp,
  initial,
}: {
  groups: BookingGroup[];
  whatsapp: string;
  initial?: string;
}) {
  const [treatment, setTreatment] = useState(initial ?? groups[0]?.items[0] ?? "");
  const [day, setDay] = useState(DAYS[1]);
  const [time, setTime] = useState(TIMES[1]);

  const message = `Hello Lalla Zina, I would like to book: ${treatment}. ${day}, in the ${time.toLowerCase()} if possible.`;

  return (
    <div className="w-full max-w-xl">
      <label htmlFor="booking-treatment" className="block text-champagne">Treatment or package</label>
      <div className="relative mt-2">
        <select
          id="booking-treatment"
          value={treatment}
          onChange={(e) => setTreatment(e.target.value)}
          className="h-14 w-full appearance-none border border-champagne/60 bg-black px-5 pr-12 text-lg text-ivory"
        >
          {groups.map((g) => (
            <optgroup key={g.label} label={g.label}>
              {g.items.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </optgroup>
          ))}
        </select>
        <ChevronDown className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-champagne" strokeWidth={1.5} aria-hidden="true" />
      </div>
      <Choice legend="Day" name="booking-day" options={DAYS} value={day} onChange={setDay} />
      <Choice legend="Time" name="booking-time" options={TIMES} value={time} onChange={setTime} />

      <p className="mt-8 border-l border-gold pl-5 text-lead text-ivory" aria-live="polite">{message}</p>
      <ButtonLink href={whatsappUrl(whatsapp, message)} className="mt-8 w-full sm:w-auto">
        <WhatsappIcon className="size-5" />
        Send on WhatsApp
      </ButtonLink>
    </div>
  );
}

function Choice({
  legend,
  name,
  options,
  value,
  onChange,
}: {
  legend: string;
  name: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <fieldset className="mt-6">
      <legend className="text-champagne">{legend}</legend>
      <div className="mt-2 flex flex-wrap gap-2.5">
        {options.map((option) => (
          <label
            key={option}
            className="flex min-h-11 cursor-pointer items-center border border-champagne/60 bg-black px-4 transition-colors has-checked:border-gold has-checked:bg-gold has-checked:text-black has-focus-visible:outline-2 has-focus-visible:outline-offset-4 has-focus-visible:outline-gold"
          >
            <input
              type="radio"
              name={name}
              value={option}
              checked={value === option}
              onChange={() => onChange(option)}
              className="sr-only"
            />
            {option}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
