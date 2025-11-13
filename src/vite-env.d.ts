/// <reference types="vite/client" />

// Cashfree SDK types
interface Window {
  Cashfree: (config: { mode: "sandbox" | "production" }) => {
    checkout: (options: {
      paymentSessionId: string;
      returnUrl?: string;
      onSuccess?: () => void;
      onFailure?: () => void;
    }) => void;
  };
}
