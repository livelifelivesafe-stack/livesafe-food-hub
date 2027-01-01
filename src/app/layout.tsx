import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LiveSafe Food Hub",
  description:
    "Bioengineered ingredient & filler scanner, homesteading guides, and Harvest Kitchen recipes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
