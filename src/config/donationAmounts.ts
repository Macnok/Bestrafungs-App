export const donationAmounts = [1, 3, 5, 10] as const;

export type DonationAmount = (typeof donationAmounts)[number];
