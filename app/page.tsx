import ServiceAccordion from '@/components/ServiceAccordion';
import Link from 'next/link';
import IdentityPreview from '@/components/IdentityPreview';
import { Callout, Principles } from '@/components/StudioSections';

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
        <p>We build custom websites, run Meta ads and design digital business cards so local customers can find you and get in touch.</p>
        <div className="actions">
          <Link className="btn" href="/contact">Start a project ↗</Link>
          <a className="textLink" href="#services">Explore services ↓</a>
        </div>
      </div>
    </section>
    <section className="paper"><div className="wrap intro">
      <h2>Design, development and advertising under one roof.</h2>
      <div><p>We’re a multidisciplinary team in Surat. We help people discover your business, understand what you offer and reach you directly.</p>
      <Link className="textLink" href="/about">Meet the studio ↗</Link></div>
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
  </>;
}
