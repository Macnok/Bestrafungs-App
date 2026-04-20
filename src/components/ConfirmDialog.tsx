import { useEffect, useRef } from "react";
import { formatCurrency } from "../lib/formatCurrency";
import type { DonationAmount } from "../config/donationAmounts";
import type { Recipient } from "../types/payment";

type ConfirmDialogProps = {
  recipient: Recipient;
  amount: DonationAmount;
  isProcessing: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

export function ConfirmDialog({
  recipient,
  amount,
  isProcessing,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  const confirmButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    confirmButtonRef.current?.focus();

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && !isProcessing) {
        onCancel();
      }
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isProcessing, onCancel]);

  return (
    <div
      className="fixed inset-0 z-50 grid items-end bg-black/55 p-4 sm:items-center"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isProcessing) {
          onCancel();
        }
      }}
    >
      <section
        className="mx-auto w-full max-w-md rounded-lg bg-white p-5 shadow-lift"
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        aria-describedby="confirm-description"
      >
        <div className="mb-4 grid h-14 w-14 place-items-center rounded-lg border border-calm-600/15 bg-calm-100 p-2 text-calm-600">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-full w-full">
            <path
              d="M12 3 20 7.2v5.9c0 5-3.2 9.2-8 10.9-4.8-1.7-8-5.9-8-10.9V7.2L12 3Z"
              fill="currentColor"
              opacity="0.14"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path
              d="M9 12.2 11.2 14.4 15.7 9.8"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
            />
          </svg>
        </div>
        <h2 id="confirm-title" className="text-2xl font-black text-ink">
          Bewusst bestaetigen
        </h2>
        <p id="confirm-description" className="mt-2 leading-6 text-slate-600">
          Du bereitest eine simulierte Spende ueber {formatCurrency(amount)} an {recipient.name} vor.
        </p>
        <div className="mt-4 grid gap-1 rounded-lg bg-calm-50 p-3">
          <span className="text-xs font-black uppercase text-slate-500">IBAN</span>
          <strong className="break-words font-mono text-sm text-ink">{recipient.iban}</strong>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_1.25fr]">
          <button
            className="inline-flex min-h-14 items-center justify-center rounded-lg border border-line bg-white px-4 font-black text-ink transition hover:border-calm-600 focus:outline-none focus-visible:ring-4 focus-visible:ring-signal-coral disabled:cursor-not-allowed disabled:opacity-55"
            type="button"
            disabled={isProcessing}
            onClick={onCancel}
          >
            Abbrechen
          </button>
          <button
            ref={confirmButtonRef}
            className="inline-flex min-h-14 items-center justify-center rounded-lg bg-calm-600 px-4 font-black text-white transition hover:bg-calm-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-signal-coral disabled:cursor-not-allowed disabled:opacity-55"
            type="button"
            disabled={isProcessing}
            onClick={onConfirm}
          >
            {isProcessing ? "Simulation laeuft..." : "Ja, simulieren"}
          </button>
        </div>
      </section>
    </div>
  );
}
