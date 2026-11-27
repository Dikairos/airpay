import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AirPay",
  description: "Send money. Even without internet.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body>{children}</body>
    </html>
  );
}
