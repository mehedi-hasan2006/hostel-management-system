import "./globals.css";
import "./bangladesh-theme.css";
import { Noto_Sans_Bengali } from "next/font/google";

const bengali = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  variable: "--font-bengali",
  display: "swap",
});

export const metadata = {
  title: "নিবাস — হোস্টেল ব্যবস্থাপনা",
  description: "বাংলাদেশের শিক্ষার্থী ও আবাসিক হল ব্যবস্থাপনার সহজ ডিজিটাল ঠিকানা।",
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn-BD" className={`h-full antialiased ${bengali.variable}`} data-scroll-behavior="smooth">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
