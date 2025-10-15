import './globals.css';

export const metadata = {
  title: 'Aurora — Timeless Essentials',
  description:
    'Elevated essentials for everyday living. Discover thoughtfully designed pieces built to last.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <a href="#main" className="skip-link">Skip to content</a>
        {children}
      </body>
    </html>
  );
}
