import { classNames } from "../lib/classNames";
import type { Recipient } from "../types/payment";

type RecipientCardProps = {
  recipient: Recipient;
  isSelected: boolean;
  onSelect: () => void;
};

export function RecipientCard({ recipient, isSelected, onSelect }: RecipientCardProps) {
  return (
    <button
      className={classNames(
        "grid min-h-[104px] w-full grid-cols-[48px_1fr_28px] items-center gap-3 rounded-lg border bg-white p-3.5 text-left shadow-soft transition hover:border-calm-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-signal-coral",
        isSelected ? "border-calm-600 ring-1 ring-calm-600/20" : "border-line",
      )}
      type="button"
      role="option"
      aria-selected={isSelected}
      onClick={onSelect}
    >
      <span
        className={classNames(
          "grid h-12 w-12 place-items-center rounded-lg text-base font-black text-white",
          recipient.accentClass,
        )}
        aria-hidden="true"
      >
        {recipient.shortName}
      </span>
      <span className="grid min-w-0 gap-1">
        <span className="text-base font-black text-ink">{recipient.name}</span>
        <span className="text-sm leading-5 text-slate-600">{recipient.description}</span>
        <span className="break-words font-mono text-xs leading-5 text-slate-500">{recipient.iban}</span>
      </span>
      <span
        className={classNames(
          "grid h-7 w-7 place-items-center rounded-full bg-calm-600 text-white transition",
          isSelected ? "scale-100 opacity-100" : "scale-75 opacity-0",
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 20 20" className="h-4 w-4">
          <path
            d="M4 10.4 8.2 14.5 16 6"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2.4"
          />
        </svg>
      </span>
    </button>
  );
}
