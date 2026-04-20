import { useMemo, useState } from "react";
import { AmountSelector } from "./components/AmountSelector";
import { ConfirmDialog } from "./components/ConfirmDialog";
import { RecipientCard } from "./components/RecipientCard";
import { SuccessView } from "./components/SuccessView";
import { SummaryPanel } from "./components/SummaryPanel";
import { donationAmounts, type DonationAmount } from "./config/donationAmounts";
import { recipients } from "./config/recipients";
import { formatCurrency } from "./lib/formatCurrency";
import { simulatedPaymentService } from "./services/paymentService";
import type { PaymentResult } from "./types/payment";

export function App() {
  const [selectedRecipientId, setSelectedRecipientId] = useState(recipients[0]?.id ?? "");
  const [selectedAmount, setSelectedAmount] = useState<DonationAmount>(
    donationAmounts[1] ?? donationAmounts[0],
  );
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentResult, setPaymentResult] = useState<PaymentResult | null>(null);
  const [error, setError] = useState("");

  const selectedRecipient = useMemo(
    () => recipients.find((recipient) => recipient.id === selectedRecipientId) ?? null,
    [selectedRecipientId],
  );

  const canPreparePayment = Boolean(selectedRecipient && selectedAmount);

  function openConfirmation() {
    if (!selectedRecipient) {
      setError("Bitte waehle zuerst eine Organisation aus.");
      return;
    }

    setError("");
    setIsConfirmOpen(true);
  }

  async function confirmPaymentSimulation() {
    if (!selectedRecipient) {
      setError("Bitte waehle zuerst eine Organisation aus.");
      setIsConfirmOpen(false);
      return;
    }

    setIsProcessing(true);
    setError("");

    try {
      const result = await simulatedPaymentService.prepareDonation({
        recipientId: selectedRecipient.id,
        recipientName: selectedRecipient.name,
        iban: selectedRecipient.iban,
        amount: selectedAmount,
        currency: "EUR",
        source: "mvp-simulation",
      });

      setPaymentResult(result);
      setIsConfirmOpen(false);
    } catch {
      setError("Die Simulation konnte nicht vorbereitet werden. Bitte erneut versuchen.");
    } finally {
      setIsProcessing(false);
    }
  }

  function resetFlow() {
    setPaymentResult(null);
    setIsConfirmOpen(false);
    setIsProcessing(false);
    setError("");
  }

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-4 pb-32 pt-5 sm:px-6 sm:pb-12 lg:pt-10">
      <section className="grid grid-cols-[52px_1fr] items-start gap-3 py-4 sm:grid-cols-[64px_1fr] sm:gap-5 sm:py-8">
        <div className="grid h-[52px] w-[52px] place-items-center rounded-lg border border-calm-600/15 bg-calm-100 p-2.5 text-calm-600 sm:h-16 sm:w-16 sm:p-3">
          <ShieldCheckIcon />
        </div>
        <div>
          <p className="mb-2 text-xs font-black uppercase text-calm-700">Freiwillige Selbstdisziplin</p>
          <h1 className="max-w-3xl text-[2rem] font-black leading-none text-ink sm:text-5xl lg:text-6xl">
            Regel verpasst? Spende vorbereiten.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
            Timebox nicht eingehalten? Waehle eine Organisation, einen kleinen Betrag und
            bestaetige bewusst. Im MVP wird die Zahlung nur simuliert.
          </p>
        </div>
      </section>

      {paymentResult ? (
        <SuccessView paymentResult={paymentResult} onReset={resetFlow} />
      ) : (
        <>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(320px,0.82fr)] lg:items-start">
            <section aria-labelledby="recipient-title">
              <SectionTitle number="1" title="Empfaenger waehlen" id="recipient-title" />
              <div className="grid gap-3" role="listbox" aria-label="Gemeinnuetzige Organisationen">
                {recipients.map((recipient) => (
                  <RecipientCard
                    key={recipient.id}
                    recipient={recipient}
                    isSelected={recipient.id === selectedRecipientId}
                    onSelect={() => {
                      setSelectedRecipientId(recipient.id);
                      setError("");
                    }}
                  />
                ))}
              </div>
            </section>

            <aside className="lg:sticky lg:top-6" aria-label="Zusammenfassung der Spende">
              <SummaryPanel recipient={selectedRecipient} amount={selectedAmount} error={error} />
            </aside>

            <section aria-labelledby="amount-title">
              <SectionTitle number="2" title="Betrag" id="amount-title" />
              <AmountSelector
                amounts={donationAmounts}
                selectedAmount={selectedAmount}
                onSelect={(amount) => {
                  setSelectedAmount(amount);
                  setError("");
                }}
              />
            </section>
          </div>

          <div className="fixed inset-x-0 bottom-0 z-20 grid gap-2 border-t border-line bg-white/95 px-4 py-3 shadow-[0_-14px_42px_rgba(23,33,29,0.12)] backdrop-blur supports-[padding:max(0px)]:pb-[max(0.75rem,env(safe-area-inset-bottom))] sm:static sm:mt-6 sm:grid-cols-[1fr_auto] sm:items-center sm:rounded-lg sm:border sm:p-3 sm:shadow-soft">
            <div className="flex min-w-0 items-center justify-between gap-3 text-sm text-slate-600">
              <span className="truncate">{selectedRecipient?.name ?? "Empfaenger waehlen"}</span>
              <strong className="shrink-0 text-ink">{formatCurrency(selectedAmount)}</strong>
            </div>
            <button
              className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-lg bg-calm-600 px-6 font-black text-white shadow-[0_10px_26px_rgba(15,118,110,0.28)] transition hover:bg-calm-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-signal-coral disabled:cursor-not-allowed disabled:opacity-55 sm:w-auto sm:min-w-60"
              type="button"
              disabled={!canPreparePayment}
              onClick={openConfirmation}
            >
              <span>Zahlung ausloesen</span>
              <ArrowRightIcon />
            </button>
          </div>
        </>
      )}

      {isConfirmOpen && selectedRecipient ? (
        <ConfirmDialog
          amount={selectedAmount}
          recipient={selectedRecipient}
          isProcessing={isProcessing}
          onCancel={() => setIsConfirmOpen(false)}
          onConfirm={confirmPaymentSimulation}
        />
      ) : null}
    </main>
  );
}

function SectionTitle({ number, title, id }: { number: string; title: string; id: string }) {
  return (
    <div className="mb-3 flex items-center gap-2">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-calm-100 text-sm font-black text-calm-700">
        {number}
      </span>
      <h2 id={id} className="text-lg font-black text-ink">
        {title}
      </h2>
    </div>
  );
}

function ShieldCheckIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-full w-full">
      <path
        d="M24 4 39.6 10.8v11.7c0 9.7-6.2 18.2-15.6 21.5C14.6 40.7 8.4 32.2 8.4 22.5V10.8L24 4Z"
        fill="currentColor"
        opacity="0.14"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M16 24.4 21.1 29.5 32.6 18"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.8"
      />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}
