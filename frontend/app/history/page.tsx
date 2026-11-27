"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Clock3,
  Zap,
} from "lucide-react";
import BottomNavigation from "../components/bottom-navigation";
import ScreenHeader from "../components/screen-header";

type HistoryFilter = "All" | "Sent" | "Received";

const transactions = [
  {
    id: "received",
    status: "Received",
    amount: "+0.50 SOL",
    direction: "Received",
    date: "Nov 26",
    time: "2:18 PM",
    dateTime: "2026-11-26T14:18",
    tone: "received",
    Icon: Check,
  },
  {
    id: "sent",
    status: "Sent",
    amount: "-0.25 SOL",
    direction: "Sent",
    date: "Nov 25",
    time: "7:42 PM",
    dateTime: "2026-11-25T19:42",
    tone: "sent",
    Icon: ArrowUpRight,
  },
  {
    id: "pending",
    status: "Pending",
    amount: "+0.50 SOL",
    direction: "Received",
    date: "Nov 24",
    time: "4:10 PM",
    dateTime: "2026-11-24T16:10",
    tone: "pending",
    Icon: Clock3,
  },
  {
    id: "confirmed",
    status: "Confirmed",
    amount: "+1.00 SOL",
    direction: "Received",
    date: "Nov 23",
    time: "1:24 PM",
    dateTime: "2026-11-23T13:24",
    tone: "received",
    Icon: Check,
  },
];

const filters: HistoryFilter[] = ["All", "Sent", "Received"];

export default function HistoryPage() {
  const [filter, setFilter] = useState<HistoryFilter>("All");
  const visibleTransactions = transactions.filter(
    (transaction) => filter === "All" || transaction.direction === filter,
  );

  return (
    <main className="transaction-page history-page">
      <ScreenHeader title="Transaction History" />

      <div className="transaction-content history-content">
        <div className="history-filters" role="group" aria-label="Filter transactions">
          {filters.map((option) => (
            <button
              key={option}
              className={filter === option ? "selected" : ""}
              type="button"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <section className="history-list" aria-label={`${filter} transactions`}>
          {visibleTransactions.map(
            ({ id, status, amount, date, time, dateTime, tone, Icon }) => (
              <article className={`history-row ${tone}`} key={id}>
                <div className="history-transaction">
                  <span className="history-status-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={2.5} />
                  </span>
                  <div className="history-transaction-copy">
                    <span className="history-status">{status}</span>
                    <span className="history-amount">{amount}</span>
                  </div>
                </div>
                <time className="history-timestamp" dateTime={dateTime}>
                  <span>{date}</span>
                  <span>{time}</span>
                </time>
              </article>
            ),
          )}
          {visibleTransactions.length === 0 && (
            <p className="history-empty">No transactions in this category.</p>
          )}
        </section>

        <aside className="history-note">
          <Zap size={24} fill="currentColor" aria-hidden="true" />
          <p>
            Transactions are confirmed on Solana once you&apos;re back online.
          </p>
        </aside>
      </div>

      <BottomNavigation active="history" />
    </main>
  );
}
