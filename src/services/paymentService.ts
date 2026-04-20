import type { PaymentRequest, PaymentResult, PaymentService } from "../types/payment";

export const simulatedPaymentService: PaymentService = {
  async prepareDonation(request: PaymentRequest): Promise<PaymentResult> {
    validatePaymentRequest(request);
    await wait(650);

    return {
      id: `mvp-${Date.now()}`,
      status: "simulated",
      preparedAt: new Date().toISOString(),
      recipientId: request.recipientId,
      recipientName: request.recipientName,
      iban: request.iban,
      amount: request.amount,
      currency: request.currency,
    };
  },
};

function validatePaymentRequest(request: PaymentRequest) {
  const requiredFields: Array<keyof PaymentRequest> = [
    "recipientId",
    "recipientName",
    "iban",
    "amount",
    "currency",
  ];
  const missingField = requiredFields.find((field) => !request[field]);

  if (missingField) {
    throw new Error(`Payment request is missing "${missingField}".`);
  }
}

function wait(milliseconds: number) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, milliseconds);
  });
}
