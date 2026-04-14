import "./globals.css";

export const metadata = {
  title: "雪印メグミルク スローライフキャンペーン",
  description: "2週間無料宅配キャンペーンお申し込みページ",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
