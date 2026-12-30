import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SmartBudget | Make room for what matters",
  description: "Plan your money with a simple four-bucket budget. Free to run locally, with cloud hosting optional.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
