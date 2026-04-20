import { classNames } from "../lib/classNames";
import { formatCurrency } from "../lib/formatCurrency";
import type { DonationAmount } from "../config/donationAmounts";

type AmountSelectorProps = {
  amounts: readonly DonationAmount[];
  selectedAmount: DonationAmount;
  onSelect: (amount: DonationAmount) => void;
};

export function AmountSelector({ amounts, selectedAmount, onSelect }: AmountSelectorProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {amounts.map((amount) => {
        const isSelected = amount === selectedAmount;

        return (
          <button
            key={amount}
            className={classNames(
              "min-h-16 rounded-lg border px-3 text-lg font-black transition focus:outline-none focus-visible:ring-4 focus-visible:ring-signal-coral",
              isSelected
                ? "border-calm-600 bg-calm-600 text-white"
                : "border-line bg-white text-ink hover:border-calm-600",
            )}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onSelect(amount)}
          >
            {formatCurrency(amount)}
          </button>
        );
      })}
    </div>
  );
}
