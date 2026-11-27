"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, Lightbulb } from "lucide-react";
import MockQrCode from "../components/mock-qr-code";
import ScreenHeader from "../components/screen-header";

const paymentCode = "48291";
const walletAddress = "8F3Q...zkp9";

export default function ReceivePage() {
  const [copied, setCopied] = useState<"code" | "address" | null>(null);
  const [copyError, setCopyError] = useState("");

  async function copyValue(value: string, label: "code" | "address") {
    setCopied(null);
    setCopyError("");

    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
    } catch {
      setCopyError("Copy failed. Please select and copy the value manually.");
    }
  }

  return (
    <main className="transaction-page receive-page">
      <ScreenHeader title="Receive SOL" />

      <div className="transaction-content">
        <div className="receive-layout">
          <section className="receive-code-panel">
            <p className="transaction-panel-label">Your Payment Code</p>
            <div className="payment-code-row">
              <div className="payment-code" aria-label={`Code ${paymentCode}`}>
                {paymentCode.split("").map((digit, index) => (
                  <span key={`${digit}-${index}`}>{digit}</span>
                ))}
              </div>
              <button
                className="icon-copy-button"
                type="button"
                aria-label="Copy payment code"
                onClick={() => copyValue(paymentCode, "code")}
              >
                {copied === "code" ? (
                  <Check size={19} />
                ) : (
                  <Copy size={19} />
                )}
              </button>
            </div>
          </section>

          <section className="receive-qr-panel">
            <p className="share-prompt">Share this code with your friend</p>
            <div className="qr-frame">
              <span className="qr-corner top-left" aria-hidden="true" />
              <span className="qr-corner top-right" aria-hidden="true" />
              <span className="qr-corner bottom-left" aria-hidden="true" />
              <span className="qr-corner bottom-right" aria-hidden="true" />
              <MockQrCode />
            </div>
          </section>

          <div className="payment-divider" aria-label="or">
            <span />
            <span>or</span>
            <span />
          </div>

          <section className="receive-wallet-panel">
            <p className="transaction-panel-label">Your Wallet Address</p>
            <div className="wallet-address-row">
              <span>{walletAddress}</span>
              <button
                className="icon-copy-button"
                type="button"
                aria-label="Copy wallet address"
                onClick={() => copyValue(walletAddress, "address")}
              >
                {copied === "address" ? (
                  <Check size={19} />
                ) : (
                  <Copy size={19} />
                )}
              </button>
            </div>
          </section>

          <aside className="receive-tip">
            <Lightbulb size={22} strokeWidth={2} aria-hidden="true" />
            <p>
              <strong>Tip:</strong> Share your code or QR for easier payments.
            </p>
          </aside>

          <p className="transaction-feedback" aria-live="polite">
            {copyError ||
              (copied ? `${copied === "code" ? "Payment code" : "Wallet address"} copied.` : "")}
          </p>

          <Link className="primary-transaction-button" href="/dashboard">
            Done
          </Link>
        </div>
      </div>
    </main>
  );
}
