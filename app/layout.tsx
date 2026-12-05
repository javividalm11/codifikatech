import localFont from 'next/font/local';
import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollEnhancements from '@/components/ScrollEnhancements';
import AssistantWidget from '@/components/AssistantWidget';
import './globals.css';
import './design-system.css';
const inter = localFont({
  src: '../public/fonts/inter.woff2',
  variable: '--font-body',
  display: 'swap',
  weight: '400 700',
});
const bricolage = localFont({
  src: '../public/fonts/bricolage.woff2',
  variable: '--font-heading',
  display: 'swap',
  weight: '400 700',
});
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://127.0.0.1:3000'),
  title: {
    default: 'CODIFIKA · Tecnología que hace avanzar tu negocio',
    template: '%s | CODIFIKA',
  },
  description:
    'Desarrollo de software, integraciones y soluciones tecnológicas para conectar y hacer crecer tu empresa.',
  openGraph: {
    locale: 'es_MX',
    type: 'website',
    siteName: 'CODIFIKA',
    images: [{ url: '/opengraph-image', width: 1200, height: 630 }],
  },
  robots: {
    index: process.env.SITE_INDEXABLE === 'true',
    follow: process.env.SITE_INDEXABLE === 'true',
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" data-scroll-behavior="smooth">
      <body className={`${inter.variable} ${bricolage.variable}`}>
        <a className="skip" href="#contenido">
          Saltar al contenido
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Codifika Technologies',
              url: process.env.NEXT_PUBLIC_SITE_URL || 'http://127.0.0.1:3000',
              email: 'comercial@codifika.net',
              logo: new URL(
                '/images/CodifikaLogo.png',
                process.env.NEXT_PUBLIC_SITE_URL || 'http://127.0.0.1:3000',
              ).href,
            }).replace(/</g, '\\u003c'),
          }}
        />
        <Header />
        <ScrollEnhancements />
        <main id="contenido">{children}</main>
        <Footer />
        <AssistantWidget />
      </body>
    </html>
  );
}
