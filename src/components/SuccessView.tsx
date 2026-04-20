import { formatCurrency } from "../lib/formatCurrency";
import type { PaymentResult } from "../types/payment";

type SuccessViewProps = {
  paymentResult: PaymentResult;
  onReset: () => void;
};

export function SuccessView({ paymentResult, onReset }: SuccessViewProps) {
  return (
    <section
      className="mx-auto mt-3 grid max-w-2xl rounded-lg border border-line bg-white p-5 shadow-lift sm:p-6"
      aria-labelledby="success-title"
    >
      <div className="mb-4 grid h-14 w-14 place-items-center rounded-lg border border-calm-600/15 bg-calm-100 p-2 text-calm-600">
        <svg viewBox="0 0 48 48" aria-hidden="true" className="h-full w-full">
          <path
            d="M24 44c11 0 20-9 20-20S35 4 24 4 4 13 4 24s9 20 20 20Z"
            fill="currentColor"
            opacity="0.14"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M15 24.8 21 30.8 33.5 18.3"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="3"
          />
        </svg>
      </div>
      <p className="mb-2 text-xs font-black uppercase text-calm-700">MVP Simulation</p>
      <h2 id="success-title" className="text-2xl font-black text-ink">
        Spende erfolgreich vorbereitet
      </h2>
      <p className="mt-2 leading-6 text-slate-600">
        Die Zahlung wurde nicht ausgefuehrt. Der Vorgang wurde nur lokal simuliert und kann
        spaeter an einen echten Zahlungsanbieter angebunden werden.
      </p>
      <dl className="mt-5 grid gap-0">
        <div className="grid gap-1 border-b border-line py-3">
          <dt className="text-xs font-black uppercase text-slate-500">Organisation</dt>
          <dd className="font-black text-ink">{paymentResult.recipientName}</dd>
        </div>
        <div className="grid gap-1 border-b border-line py-3">
          <dt className="text-xs font-black uppercase text-slate-500">Betrag</dt>
          <dd className="font-black text-ink">{formatCurrency(paymentResult.amount)}</dd>
        </div>
        <div className="grid gap-1 py-3">
          <dt className="text-xs font-black uppercase text-slate-500">Status</dt>
          <dd className="font-black text-ink">Zahlung im MVP simuliert</dd>
        </div>
      </dl>
      <button
        className="mt-5 inline-flex min-h-14 w-full items-center justify-center rounded-lg bg-calm-600 px-5 font-black text-white transition hover:bg-calm-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-signal-coral"
        type="button"
        onClick={onReset}
      >
        Neue Spende vorbereiten
      </button>
    </section>
  );
}
