import type { DonationAmount } from "../config/donationAmounts";

export type Currency = "EUR";

export type Recipient = {
  id: string;
  name: string;
  description: string;
  iban: string;
  shortName: string;
  accentClass: string;
};

export type PaymentRequest = {
  recipientId: string;
  recipientName: string;
  iban: string;
  amount: DonationAmount;
  currency: Currency;
  source: "mvp-simulation";
};

export type PaymentResult = {
  id: string;
  status: "simulated";
  preparedAt: string;
  recipientId: string;
  recipientName: string;
  iban: string;
  amount: DonationAmount;
  currency: Currency;
};

export type PaymentService = {
  prepareDonation: (request: PaymentRequest) => Promise<PaymentResult>;
};
