import Link from "next/link";
import { ClipboardList, House, Settings } from "lucide-react";

type BottomNavigationProps = {
  active: "home" | "history" | "settings";
};

export default function BottomNavigation({
  active,
}: BottomNavigationProps) {
  return (
    <nav className="bottom-navigation" aria-label="Main navigation">
      <div className="bottom-navigation-inner">
        <Link
          className={`bottom-navigation-item${active === "home" ? " active" : ""}`}
          href="/dashboard"
          aria-current={active === "home" ? "page" : undefined}
        >
          <House size={21} strokeWidth={2.2} />
          <span>Home</span>
        </Link>
        <Link
          className={`bottom-navigation-item${active === "history" ? " active" : ""}`}
          href="/history"
          aria-current={active === "history" ? "page" : undefined}
        >
          <ClipboardList size={21} strokeWidth={2.2} />
          <span>History</span>
        </Link>
        <Link
          className={`bottom-navigation-item${active === "settings" ? " active" : ""}`}
          href="/settings"
          aria-current={active === "settings" ? "page" : undefined}
        >
          <Settings size={21} strokeWidth={2.2} />
          <span>Settings</span>
        </Link>
      </div>
    </nav>
  );
}
