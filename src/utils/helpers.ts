export const getPaymentMethodLabel = (method: string): string => {
  const labels: Record<string, string> = {
    card: 'Credit/Debit Card',
    paypal: 'PayPal',
    cod: 'Cash on Delivery',
  }
  return labels[method] || method
}