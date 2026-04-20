import { formatCurrency } from "../lib/formatCurrency";
import type { DonationAmount } from "../config/donationAmounts";
import type { Recipient } from "../types/payment";

type SummaryPanelProps = {
  recipient: Recipient | null;
  amount: DonationAmount;
  error: string;
};

export function SummaryPanel({ recipient, amount, error }: SummaryPanelProps) {
  return (
    <section className="rounded-lg border border-line bg-white p-4 shadow-soft" aria-labelledby="summary-title">
      <div className="mb-3 flex items-center gap-2">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-calm-100 text-sm font-black text-calm-700">
          3
        </span>
        <h2 id="summary-title" className="text-lg font-black text-ink">
          Zusammenfassung
        </h2>
      </div>

      <dl className="grid gap-0">
        <div className="grid gap-1 border-b border-line py-3">
          <dt className="text-xs font-black uppercase text-slate-500">Organisation</dt>
          <dd className="font-black text-ink">{recipient?.name ?? "Noch nicht gewaehlt"}</dd>
        </div>
        <div className="grid gap-1 border-b border-line py-3">
          <dt className="text-xs font-black uppercase text-slate-500">IBAN</dt>
          <dd className="break-words font-mono text-sm font-bold text-ink">
            {recipient?.iban ?? "Noch nicht verfuegbar"}
          </dd>
        </div>
        <div className="grid gap-1 py-3">
          <dt className="text-xs font-black uppercase text-slate-500">Betrag</dt>
          <dd className="font-black text-ink">{formatCurrency(amount)}</dd>
        </div>
      </dl>

      <p className="mt-2 rounded-lg border border-orange-200 bg-orange-50 p-3 text-sm leading-5 text-orange-900">
        Keine echte Zahlung. Dieser MVP bereitet nur eine nachvollziehbare Simulation vor.
      </p>

      {error ? (
        <p className="mt-3 font-bold text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </section>
  );
}
