"use client";

import { useRef, useState, type ClipboardEvent, type KeyboardEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  ScanLine,
  UserRound,
  Waypoints,
} from "lucide-react";
import ScreenHeader from "../components/screen-header";

type RecipientMode = "code" | "address";

export default function SendPage() {
  const router = useRouter();
  const [mode, setMode] = useState<RecipientMode>("code");
  const [code, setCode] = useState(["4", "8", "2", "9", "1"]);
  const [address, setAddress] = useState("");
  const [amount, setAmount] = useState("0.50");
  const [feedback, setFeedback] = useState("");
  const [feedbackType, setFeedbackType] = useState<"error" | "success">(
    "success",
  );
  const digitInputs = useRef<Array<HTMLInputElement | null>>([]);

  function updateDigit(index: number, value: string) {
    const digit = value.replace(/\D/g, "").slice(-1);
    const nextCode = [...code];
    nextCode[index] = digit;
    setCode(nextCode);

    if (digit && index < digitInputs.current.length - 1) {
      digitInputs.current[index + 1]?.focus();
    }
  }

  function handleDigitKeyDown(
    index: number,
    event: KeyboardEvent<HTMLInputElement>,
  ) {
    if (event.key === "Backspace" && !code[index] && index > 0) {
      digitInputs.current[index - 1]?.focus();
    }
  }

  function handleCodePaste(event: ClipboardEvent<HTMLDivElement>) {
    const pastedDigits = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, code.length);

    if (!pastedDigits) {
      return;
    }

    event.preventDefault();
    setCode([
      ...pastedDigits,
      ...Array.from({ length: code.length - pastedDigits.length }, () => ""),
    ]);
    digitInputs.current[Math.min(pastedDigits.length, code.length - 1)]?.focus();
  }

  function fillMockAddress() {
    setAddress("8F3QmJxv7yN6kP2r4dQa");
    setFeedback("Mock wallet address filled.");
    setFeedbackType("success");
  }

  function handleContinue() {
    const numericAmount = Number(amount);

    if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
      setFeedback("Enter an amount greater than 0 SOL.");
      setFeedbackType("error");
      return;
    }

    if (mode === "code" && code.some((digit) => !digit)) {
      setFeedback("Enter all five digits of the recipient's code.");
      setFeedbackType("error");
      return;
    }

    if (mode === "address" && !address.trim()) {
      setFeedback("Enter a wallet address to continue.");
      setFeedbackType("error");
      return;
    }

    router.push("/offline-transfer");
  }

  const recipientName =
    mode === "code"
      ? code.join("") === "48291"
        ? "Alex"
        : "Recipient"
      : address.trim()
        ? "Wallet recipient"
        : "Add a wallet address";

  return (
    <main className="transaction-page send-page">
      <ScreenHeader title="Send SOL" />

      <div className="transaction-content">
        <div className="send-layout">
          <section className="send-recipient-panel">
            <div className="send-mode-tabs" role="tablist" aria-label="Recipient type">
              <button
                className={mode === "code" ? "selected" : ""}
                type="button"
                role="tab"
                aria-selected={mode === "code"}
                onClick={() => {
                  setMode("code");
                  setFeedback("");
                }}
              >
                By Code
              </button>
              <button
                className={mode === "address" ? "selected" : ""}
                type="button"
                role="tab"
                aria-selected={mode === "address"}
                onClick={() => {
                  setMode("address");
                  setFeedback("");
                }}
              >
                By Address
              </button>
            </div>

            {mode === "code" && (
              <>
                <label className="transaction-field-label">
                  Enter Recipient&apos;s Code
                </label>
                <div className="recipient-code-inputs" onPaste={handleCodePaste}>
                  {code.map((digit, index) => (
                    <input
                      key={index}
                      ref={(element) => {
                        digitInputs.current[index] = element;
                      }}
                      aria-label={`Recipient code digit ${index + 1}`}
                      className="recipient-code-input"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={1}
                      value={digit}
                      onKeyDown={(event) => handleDigitKeyDown(index, event)}
                      onChange={(event) =>
                        updateDigit(index, event.currentTarget.value)
                      }
                    />
                  ))}
                </div>

                <div className="recipient-divider">
                  <span />
                  <span>or</span>
                  <span />
                </div>
              </>
            )}

            <label className="transaction-field-label" htmlFor="wallet-address">
              Enter Wallet Address
            </label>
            <div className="address-input-wrap">
              <input
                id="wallet-address"
                className="wallet-address-input"
                type="text"
                autoComplete="off"
                placeholder="Eg. 8F3Q...zkp9"
                value={address}
                onChange={(event) => setAddress(event.currentTarget.value)}
              />
              <button
                className="scan-address-button"
                type="button"
                aria-label="Fill a mock wallet address"
                onClick={fillMockAddress}
              >
                <ScanLine size={20} strokeWidth={2} />
              </button>
            </div>
          </section>

          <section className="send-amount-panel">
            <label className="transaction-field-label" htmlFor="send-amount">
              Amount (SOL)
            </label>
            <div className="amount-input-wrap">
              <input
                id="send-amount"
                className="amount-input"
                type="number"
                min="0"
                step="0.01"
                value={amount}
                onChange={(event) => setAmount(event.currentTarget.value)}
              />
              <button
                className="max-amount-button"
                type="button"
                onClick={() => setAmount("2.50")}
              >
                Max
              </button>
            </div>

            <div className="recipient-preview">
              <div className="recipient-avatar" aria-hidden="true">
                <UserRound size={22} />
              </div>
              <div className="recipient-preview-copy">
                <span>Sending to</span>
                <strong>{recipientName}</strong>
              </div>
              <div className="recipient-preview-amount">
                <Waypoints size={16} aria-hidden="true" />
                <span>{Number(amount || 0).toFixed(2)} SOL</span>
              </div>
            </div>
          </section>

          <p
            className={`transaction-feedback ${feedback ? feedbackType : ""}`}
            aria-live="polite"
          >
            {feedback}
          </p>

          <button
            className="primary-transaction-button"
            type="button"
            onClick={handleContinue}
          >
            Continue <ArrowRight size={18} strokeWidth={2.2} />
          </button>
        </div>
      </div>
    </main>
  );
}
