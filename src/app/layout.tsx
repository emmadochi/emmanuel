import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Emmanuel Obinezu — Senior Software Engineer & Digital Marketing Strategist',
  description: '10+ Years experience engineering scalable digital products, SaaS platforms, WebRTC suites, and driving high-ROAS digital marketing growth campaigns.',
  keywords: [
    'Software Engineer',
    'Digital Marketing Strategist',
    'Full Stack Developer',
    'Laravel',
    'React',
    'Next.js',
    'Flutter',
    'Meta Ads Specialist',
    'SaaS Developer',
    'Product Builder',
  ],
  authors: [{ name: 'Emmanuel Obinezu' }],
  openGraph: {
    title: 'Emmanuel Obinezu — Senior Software Engineer & Digital Marketing Strategist',
    description: 'Ultra-modern portfolio of Emmanuel Obinezu. Software Engineering, Digital Growth, SaaS, Mobile Apps & Paid Advertising.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="bg-[#030712] text-slate-100 antialiased selection:bg-blue-600 selection:text-white">
        {children}
      </body>
    </html>
  );
}
