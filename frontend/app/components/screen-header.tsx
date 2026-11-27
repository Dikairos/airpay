import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type ScreenHeaderProps = {
  title: string;
  backHref?: string;
  backLabel?: string;
};

export default function ScreenHeader({
  title,
  backHref = "/dashboard",
  backLabel = "Back to dashboard",
}: ScreenHeaderProps) {
  return (
    <header className="screen-header">
      <Link
        className="screen-back-link"
        href={backHref}
        aria-label={backLabel}
      >
        <ArrowLeft size={21} strokeWidth={2} />
      </Link>
      <h1>{title}</h1>
      <span className="screen-header-spacer" aria-hidden="true" />
    </header>
  );
}
