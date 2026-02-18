"use client";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="force-dark min-h-screen bg-background text-text-primary">{children}</div>;
}
