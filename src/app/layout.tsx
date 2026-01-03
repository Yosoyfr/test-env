import type { Metadata } from 'next';
import { Manrope } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/modules/shared/components/navbar';

const manrope = Manrope({
  variable: '--font-app-sans',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Mercado Nova',
  description: 'Ecommerce demo built with Next.js, Tailwind y Prisma.',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${manrope.variable} bg-gray-50 text-gray-900 antialiased`}>
        <Navbar />
        <main className="mx-auto max-w-6xl px-4 pb-16 pt-8">{children}</main>
      </body>
    </html>
  );
}
