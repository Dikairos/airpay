import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  QrCode,
  Send,
} from "lucide-react";
import BottomNavigation from "../components/bottom-navigation";
import SolanaMark from "../components/solana-mark";

const recentActivity = [
  {
    id: "received",
    label: "Received",
    amount: "+0.50 SOL",
    time: "2h ago",
    tone: "positive",
    Icon: ArrowDown,
  },
  {
    id: "sent",
    label: "Sent",
    amount: "-0.25 SOL",
    time: "1d ago",
    tone: "negative",
    Icon: ArrowUpRight,
  },
  {
    id: "confirmed",
    label: "Confirmed",
    amount: "+1.00 SOL",
    time: "2d ago",
    tone: "positive",
    Icon: CircleCheck,
  },
];

export default function DashboardPage() {
  return (
    <main className="dashboard-page">
      <div className="dashboard-content">
        <header className="dashboard-greeting">
          <div className="profile-avatar" aria-hidden="true">
            D
          </div>
          <div className="greeting-copy">
            <p>
              Hello, Dikaiosune <span aria-hidden="true">👋</span>
            </p>
            <div className="online-status">
              <span />
              Online
            </div>
          </div>
        </header>

        <section className="balance-card" aria-labelledby="balance-title">
          <div>
            <p className="balance-label" id="balance-title">
              Your Balance
            </p>
            <p className="balance-amount">2.50 SOL</p>
            <p className="balance-fiat">≈ $428.75</p>
          </div>
          <div className="balance-logo">
            <SolanaMark className="balance-solana-mark" />
          </div>
        </section>

        <nav className="dashboard-actions" aria-label="Payment actions">
          <Link className="dashboard-action send-action" href="/send">
            <Send size={27} strokeWidth={2.1} />
            <span>
              Send
              <br />
              SOL
            </span>
          </Link>
          <Link className="dashboard-action receive-action" href="/receive">
            <QrCode size={27} strokeWidth={2.1} />
            <span>
              Receive
              <br />
              SOL
            </span>
          </Link>
        </nav>

        <section className="activity-section" aria-labelledby="activity-title">
          <div className="activity-heading">
            <h2 id="activity-title">Recent Activity</h2>
            <Link href="/history" className="view-all-link">
              View All <ArrowRight size={15} strokeWidth={2} />
            </Link>
          </div>
          <div className="activity-list">
            {recentActivity.map(({ id, label, amount, time, tone, Icon }) => (
              <div className={`activity-row ${tone}`} key={id}>
                <div className="activity-symbol">
                  <Icon size={20} strokeWidth={2.2} />
                </div>
                <div className="activity-description">
                  <p>{label}</p>
                  <p className="activity-amount">{amount}</p>
                </div>
                <time>{time}</time>
              </div>
            ))}
          </div>
        </section>
      </div>

      <BottomNavigation active="home" />
    </main>
  );
}
