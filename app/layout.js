import './globals.css';
import { siteDescription, siteTitle, siteUrl } from './site';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  alternates: { canonical: '/' },
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: 'Dekan Brown',
    locale: 'en_US',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: siteTitle, description: siteDescription },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
