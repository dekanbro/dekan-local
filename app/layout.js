import './globals.css';

export const metadata = {
  title: 'Dekan — Websites and practical tools for Chaffee County',
  description: 'I build websites and practical tools for Chaffee County businesses, from a clearer online presence to smoother everyday work.',
  icons: { icon: '/favicon.svg' },
  openGraph: { title: 'Dekan — Websites and practical tools for Chaffee County', description: 'Websites and practical tools for Chaffee County businesses, from a clearer online presence to smoother everyday work.', type: 'website' },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
