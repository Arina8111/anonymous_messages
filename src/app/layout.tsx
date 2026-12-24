import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import AuthProvider from '../context/AuthProvider';
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner"
const jetbrainsMono = JetBrains_Mono({subsets:['latin'],variable:'--font-mono'});

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'True Feedback',
  description: 'Real feedback from real people.',
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default async function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={cn("font-mono", jetbrainsMono.variable)} >
      <body className={inter.className}>
        <AuthProvider>{children}
          <Toaster />
        </AuthProvider>
      </body>
    </html>
  );
}
