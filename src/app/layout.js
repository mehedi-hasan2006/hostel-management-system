import "./globals.css";

export const metadata = {
  title: "Haven — Hostel management, made human",
  description:
    "A calm, connected home for hostel teams and the students they look after.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
