export const stripeClientConfig = {
  publicKey: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || 'pk_test_mock_vaultpay_51N',
  options: {
    locale: 'en' as const,
  },
};