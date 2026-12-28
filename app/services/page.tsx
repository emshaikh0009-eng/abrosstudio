import type { Metadata } from 'next';
import Link from 'next/link';
import { services, Callout } from '@/components/StudioSections';
import IdentityPreview from '@/components/IdentityPreview';

export const metadata: Metadata = {
  title: 'Services | Custom Websites, Meta Ads & Metal NFC Cards | Ambros Studio',
  description: 'Explore Ambros Studio’s core capabilities: custom high-performance websites, targeted Meta ad campaigns, and luxury metal NFC business cards in Surat, Gujarat.',
};

// Local responsive images from Pexels and Unsplash
const photos = [
  { file: 'studio-sketch', width: 1280, height: 853, alt: 'Website layout studies beside a phone' }, // Pexels 196644
  { file: 'analytics', width: 1200, height: 900, alt: 'Campaign analytics charts on a laptop' }, // 1460925895917-afdab827c52f
];

export default function Services() {
  return <>
    <section className="serviceHero"><div className="wrap">
      <h1>Our services<em>.</em></h1>
      <nav aria-label="Jump to a service">{services.map(({id,name}) =>
        <a key={id} href={'#'+id}>{name}<span aria-hidden="true">↓</span></a>)}</nav>
    </div></section>
    {services.map(({id, name, intro, features}, i) =>
      <section id={id} key={id} className={'offer ' + (i === 1 ? '' : 'paper')}>
        <div className="wrap">
          <div><h2>{name}</h2><p>{intro}</p></div>
          {photos[i] ? <picture>
            <img src={`/assets/${photos[i].file}-${photos[i].width}.webp`}
              srcSet={`/assets/${photos[i].file}-640.webp 640w, /assets/${photos[i].file}-${photos[i].width}.webp ${photos[i].width}w`}
              sizes={i === 0 ? '90vw' : '(max-width: 800px) 90vw, 40vw'}
              width={photos[i].width} height={photos[i].height}
              fetchPriority={i === 0 ? 'high' : 'auto'} loading={i === 0 ? 'eager' : 'lazy'} alt={photos[i].alt}/>
          </picture> : <IdentityPreview/>}
          <ul>{features.map(item => <li key={item}>{item}</li>)}</ul>
          <Link className="textLink" href="/contact">Discuss {i === 0 ? "a website" : i === 1 ? "a campaign" : "digital cards"} ↗</Link>
        </div>
      </section>)}
    <Callout/>
  </>;
}
