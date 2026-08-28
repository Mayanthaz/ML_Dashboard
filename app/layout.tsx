import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daily Focus Predictor | ML Coursework",
  description:
    "Predict your daily focus level using sleep and nutrition factors. A machine learning coursework project.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white antialiased">{children}</body>
    </html>
  );
}
