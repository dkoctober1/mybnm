import type { Metadata } from 'next';
import { Playfair_Display, Caveat, Inter } from 'next/font/google';
import './globals.css';

const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });
const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'For Bhavana Naineesha',
  description: 'A special surprise just for you.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${playfair.variable} ${caveat.variable} ${inter.variable} antialiased min-h-screen relative`}>
        {children}
      </body>
    </html>
  );
}
