type SolanaMarkProps = {
  className?: string;
};

export default function SolanaMark({ className }: SolanaMarkProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 20"
      fill="none"
    >
      <path d="M5 2h17l-3.5 4H1.5L5 2Z" fill="#00FFA3" />
      <path d="M5 8h17l-3.5 4H1.5L5 8Z" fill="#8752F3" />
      <path d="M5 14h17l-3.5 4H1.5L5 14Z" fill="#00D1FF" />
    </svg>
  );
}
