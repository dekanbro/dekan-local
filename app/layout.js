import './globals.css';

export const metadata = {
  title: 'Dekan — Neighbor, builder, curious human',
  description: 'Based in Chaffee County, Colorado. Websites, small apps, Web3, AI, and experiments. Local roots, a little further afield.',
  icons: { icon: '/favicon.svg' },
  openGraph: { title: 'Dekan — Neighbor, builder, curious human', description: 'Building things for the web, from Chaffee County to a little further afield.', type: 'website' },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
