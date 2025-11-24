import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CursorGlow from '@/components/CursorGlow';

export const metadata: Metadata = {
  title: 'Siddhanth Erramaraju | Full Stack Developer',
  description: 'Full Stack Developer specializing in MERN stack. Building scalable web applications at JP Morgan Chase.',
  keywords: ['Full Stack Developer', 'React', 'Node.js', 'MERN', 'JavaScript', 'TypeScript'],
  authors: [{ name: 'Siddhanth Erramaraju' }],
  openGraph: {
    title: 'Siddhanth Erramaraju | Full Stack Developer',
    description: 'Full Stack Developer specializing in MERN stack.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <div className="grain" />
        <CursorGlow />
        <Navbar />
        <main className="relative z-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
