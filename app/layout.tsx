import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

// Stack Sans Notch font - using all available weights
const stackSans = localFont({
  src: [
    {
      path: '../public/fonts/StackSansNotch-ExtraLight.ttf',
      weight: '200',
      style: 'normal',
    },
    {
      path: '../public/fonts/StackSansNotch-Light.ttf',
      weight: '300',
      style: 'normal',
    },
    {
      path: '../public/fonts/StackSansNotch-Medium.ttf',
      weight: '500',
      style: 'normal',
    },
    {
      path: '../public/fonts/StackSansNotch-Regular.ttf',
      weight: '400',
      style: 'normal',
    },
    {
      path: '../public/fonts/StackSansNotch-SemiBold.ttf',
      weight: '600',
      style: 'normal',
    },
    {
      path: '../public/fonts/StackSansNotch-Bold.ttf',
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-stack-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Muhammad Afrasyab - AI Filmmaker & Graphic Designer',
  description: 'Portfolio of Muhammad Afrasyab - AI Filmmaker and Graphic Designer based in Islamabad, Pakistan. Creating compelling visual narratives with cutting-edge AI technology.',
  openGraph: {
    title: 'Muhammad Afrasyab - AI Filmmaker & Graphic Designer',
    description: 'Portfolio of Muhammad Afrasyab - AI Filmmaker and Graphic Designer based in Islamabad, Pakistan.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={stackSans.variable}>
      <body className="font-stack-sans">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
