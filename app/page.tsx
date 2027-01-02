import ServiceAccordion from '@/components/ServiceAccordion';
import ClientStrip from '@/components/ClientStrip';
import Link from 'next/link';
import IdentityPreview from '@/components/IdentityPreview';
import { Callout, Principles } from '@/components/StudioSections';
import { logoUrl, pageMetadata, siteUrl } from './seo';

export const metadata = pageMetadata(
  '/',
  'Web Design & Website Development in Surat | Ambros Studio',
  'Ambros Studio is a Surat-based digital agency offering custom website design, development, Meta Ads and NFC business cards. Discuss your project with our team.',
);

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': siteUrl + '/#organization',
  name: 'Ambros Studio',
  url: siteUrl + '/',
  logo: logoUrl,
  telephone: '+919157778915',
  email: 'ambrosstudioltd@gmail.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'VIP Gallaria, Althan',
    addressLocality: 'Surat',
    addressRegion: 'Gujarat',
    postalCode: '395017',
    addressCountry: 'IN',
  },
};

export default function HomePage() {
  return <>
    <section className="hero">
      <picture className="heroPhoto">
        <img src="/assets/wireframe-1200.webp"
          srcSet="/assets/wireframe-640.webp 640w, /assets/wireframe-1200.webp 1200w"
          sizes="(max-width: 800px) 100vw, 60vw"
          width="1200" height="900" fetchPriority="high"
          alt="A designer drawing a mobile interface by hand"/>
      </picture>
      <div className="wrap">
        <h1><span>Get found.</span> <span>Get chosen<em>.</em></span></h1>
        <p>
          <span className="heroDesktopCopy">We build custom websites, run Meta ads and design digital business cards so local customers can find you and get in touch.</span>
          <span className="heroMobileCopy">Websites, Meta ads and digital business cards that help local customers find and contact you.</span>
        </p>
        <div className="actions">
          <Link className="btn" href="/contact">Start a project ↗</Link>
          <a className="textLink" href="#services">Explore services ↓</a>
        </div>
      </div>
    </section>
    <ClientStrip />
    <section className="studioIntro"><div className="wrap intro">
      <h2>Design, development and <span>advertising under one roof.</span></h2>
      <div><p>We’re a multidisciplinary team in Surat. We help people discover your business, understand what you offer and reach you directly.</p>
      <Link className="textLink" href="/about">Meet the studio ↗</Link></div>
      <img src="/assets/studio-workspace-967.webp"
        srcSet="/assets/studio-workspace-640.webp 640w, /assets/studio-workspace-967.webp 967w"
        sizes="(max-width: 800px) 100vw, 56vw" width={967} height={466}
        loading="lazy" decoding="async" alt="Sunlit desk with a space-grey MacBook, black mug, notebooks and a plant"/>
    </div></section>
    <section id="services"><div className="wrap">
      <h2>What we do.</h2>
      <ServiceAccordion />
    </div></section>
    <section className="identityFeature"><div className="wrap">
      <h2>One tap to connect.</h2>
      <IdentityPreview/>
      <p>Share your digital profile with a tap or a QR scan. Change your details whenever you need to and keep the same card.</p>
      <a className="textLink" href="/services#digitalCards">Discover digital cards ↗</a>
    </div></section>
    <Principles/><Callout/>
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, '\\u003c') }}
    />
  </>;
}
