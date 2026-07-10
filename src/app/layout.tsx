import type { Metadata } from "next";
import "./globals.css";
import DocsShell from "@/components/DocsShell";

export const metadata: Metadata = {
  title: "CSS Mastery | Interactive Learning",
  description: "Learn Flexbox, Grid, Positioning, Box Model, and more: interactively.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Fira+Code:wght@400;500&display=swap"
        />
      </head>
      <body>
        <DocsShell>{children}</DocsShell>
      </body>
    </html>
  );
}
