/// <reference types="vite/client" />

// Cashfree SDK types
interface Window {
  Cashfree: (config: { mode: "sandbox" | "production" }) => {
    checkout: (options: {
      paymentSessionId: string;
      returnUrl?: string;
      redirectTarget?: "_modal" | "_self";
      onSuccess?: () => void;
      onFailure?: () => void;
    }) => void;
  };
}
