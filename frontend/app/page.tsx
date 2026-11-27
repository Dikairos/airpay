import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SolanaMark from "./components/solana-mark";

function AirPayMark() {
  return (
    <svg
      aria-hidden="true"
      className="brand-mark"
      viewBox="0 0 112 86"
      fill="none"
    >
      <path
        d="M7 79C17 43 32 19 75 13C88 11 99 7 107 1C104 23 89 35 69 40C42 46 27 57 20 79H7Z"
        fill="url(#mark-top)"
      />
      <path
        d="M24 79C32 55 46 43 68 39C85 36 96 29 104 20C101 42 88 55 69 60C52 64 43 70 39 79H24Z"
        fill="url(#mark-mid)"
      />
      <path
        d="M42 79C48 66 59 59 74 55C87 51 96 45 102 37C98 58 86 69 70 73C62 75 57 77 54 79H42Z"
        fill="url(#mark-bottom)"
      />
      <defs>
        <linearGradient id="mark-top" x1="13" y1="66" x2="105" y2="7">
          <stop stopColor="#7C24FF" />
          <stop offset="1" stopColor="#27D8FF" />
        </linearGradient>
        <linearGradient id="mark-mid" x1="26" y1="77" x2="102" y2="23">
          <stop stopColor="#792BFF" />
          <stop offset="1" stopColor="#25B6FF" />
        </linearGradient>
        <linearGradient id="mark-bottom" x1="43" y1="78" x2="101" y2="39">
          <stop stopColor="#7326F5" />
          <stop offset="1" stopColor="#286BFF" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Home() {
  return (
    <main className="welcome-stage">
      <section className="welcome-device" aria-label="AirPay welcome screen">
        <div className="welcome-brand">
          <AirPayMark />
          <h1>AirPay</h1>
          <p>
            Money moves,
            <br />
            even when networks don&apos;t.
          </p>
        </div>

        <div className="globe-art" aria-hidden="true">
          <div className="globe-glow" />
          <Image
            src="/airpay-globe.svg"
            alt=""
            width={720}
            height={500}
            priority
          />
        </div>

        <Link className="get-started" href="/dashboard">
          <span>Get Started</span>
          <ArrowRight size={19} strokeWidth={2.3} />
        </Link>

        <div className="powered-by">
          <SolanaMark />
          <span>Powered by Solana</span>
        </div>
      </section>
    </main>
  );
}
