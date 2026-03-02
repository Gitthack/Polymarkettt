import './globals.css';

export const metadata = {
  title: 'Polymarket 跟单平台',
  description: '聪明钱跟踪 + 多策略组合 + 排行榜',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh">
      <body>{children}</body>
    </html>
  );
}