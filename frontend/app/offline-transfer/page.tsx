"use client";

import { useState } from "react";
import {
  Bluetooth,
  Check,
  Download,
  Info,
  Radio,
} from "lucide-react";
import MockQrCode from "../components/mock-qr-code";
import ScreenHeader from "../components/screen-header";

type TransferMethod = "bluetooth" | "nfc";

export default function OfflineTransferPage() {
  const [selectedMethod, setSelectedMethod] = useState<TransferMethod | null>(
    null,
  );
  const [feedback, setFeedback] = useState("");

  function selectMethod(method: TransferMethod) {
    setSelectedMethod(method);
    setFeedback(
      `${method === "bluetooth" ? "Bluetooth" : "NFC"} selected. Device sharing is not connected in this demo.`,
    );
  }

  function saveQrCode() {
    const qrCode = document.querySelector<SVGSVGElement>(
      ".offline-qr-frame .mock-qr-code",
    );

    if (!qrCode) {
      setFeedback("Could not find the payment code to save.");
      return;
    }

    try {
      const savedQrCode = qrCode.cloneNode(true) as SVGSVGElement;
      savedQrCode.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      const file = new Blob([new XMLSerializer().serializeToString(savedQrCode)], {
        type: "image/svg+xml;charset=utf-8",
      });
      const url = URL.createObjectURL(file);
      const downloadLink = document.createElement("a");

      downloadLink.href = url;
      downloadLink.download = "airpay-offline-payment-qr.svg";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setFeedback("Mock payment QR saved to your downloads.");
    } catch {
      setFeedback("Could not save the payment code. Please try again.");
    }
  }

  return (
    <main className="transaction-page offline-transfer-page">
      <ScreenHeader
        title="Offline Transfer"
        backHref="/send"
        backLabel="Back to send"
      />

      <div className="transaction-content">
        <div className="offline-layout">
          <section className="offline-status-panel" aria-labelledby="offline-title">
            <div className="offline-success-icon" aria-hidden="true">
              <Check size={30} strokeWidth={2.8} />
            </div>
            <h2 id="offline-title">Payment Prepared!</h2>
            <p>Your transaction is ready to be exchanged offline.</p>
          </section>

          <section className="offline-qr-panel">
            <div className="offline-qr-frame">
              <span className="qr-corner top-left" aria-hidden="true" />
              <span className="qr-corner top-right" aria-hidden="true" />
              <span className="qr-corner bottom-left" aria-hidden="true" />
              <span className="qr-corner bottom-right" aria-hidden="true" />
              <MockQrCode />
            </div>
            <p>Scan this QR code or share via</p>
          </section>

          <section className="offline-actions-panel" aria-label="Offline sharing">
            <div className="offline-methods">
              <button
                className={`offline-method-button${selectedMethod === "bluetooth" ? " selected" : ""}`}
                type="button"
                aria-pressed={selectedMethod === "bluetooth"}
                onClick={() => selectMethod("bluetooth")}
              >
                <span className="offline-method-icon">
                  <Bluetooth size={23} strokeWidth={2.2} />
                </span>
                <span>Bluetooth</span>
              </button>
              <button
                className={`offline-method-button${selectedMethod === "nfc" ? " selected" : ""}`}
                type="button"
                aria-pressed={selectedMethod === "nfc"}
                onClick={() => selectMethod("nfc")}
              >
                <span className="offline-method-icon">
                  <Radio size={23} strokeWidth={2.2} />
                </span>
                <span>NFC</span>
              </button>
            </div>

            <aside className="offline-info">
              <Info size={20} aria-hidden="true" />
              <p>
                The transaction will be submitted when you get internet access.
              </p>
            </aside>

            <button
              className="offline-save-button"
              type="button"
              onClick={saveQrCode}
            >
              <Download size={18} strokeWidth={2.2} />
              Save to Gallery
            </button>
            <p className="offline-feedback" aria-live="polite">
              {feedback}
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
