import './globals.css';
import type { Metadata } from 'next';
import { Inter, Playfair_Display, Bebas_Neue } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
});

const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
});

export const metadata: Metadata = {
  title: 'INK ARTISTRY | Premium Tattoo Studio',
  description: 'Exclusive tattoos with unique identity. Premium tattoo artistry by world-renowned artists.',
  openGraph: {
    title: 'INK ARTISTRY | Premium Tattoo Studio',
    description: 'Exclusive tattoos with unique identity.',
    images: ['https://images.pexels.com/photos/7041034/pexels-photo-7041034.jpeg'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${playfair.variable} ${bebas.variable} font-sans bg-black text-white antialiased overflow-x-hidden`}>
        {children}
      </body>
    </html>
  );
}
