import { Bird } from "lucide-react";

export default function Loading() {
  return (
    <main
      className="app-loading-screen"
      role="status"
      aria-live="polite"
      aria-label="AirPay is loading"
    >
      <span className="app-loading-orbit" aria-hidden="true">
        <Bird className="app-loading-bird" strokeWidth={1.8} />
      </span>
      <span className="app-loading-brand">AirPay</span>
      <span className="app-loading-message">Getting your wallet ready</span>
      <span className="app-loading-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
    </main>
  );
}
