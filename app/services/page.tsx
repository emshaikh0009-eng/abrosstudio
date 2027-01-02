import { pageMetadata } from '../seo';
import Link from 'next/link';
import { services, Callout } from '@/components/StudioSections';
import styles from './overview.module.css';
import planning from './planning1280.webp';
import planningSmall from './planning640.webp';
import creative from './creative1280.webp';
import creativeSmall from './creative640.webp';
import sharing from './sharing1280.webp';
import sharingSmall from './sharing640.webp';

export const metadata = pageMetadata(
  '/services',
  'Web Design, Meta Ads & NFC Cards in Surat | Ambros Studio',
  'Explore website development, Meta advertising and NFC digital business card services from Ambros Studio in Surat, Gujarat. Find the right service for your business.',
);

// Pexels License, photos 3471423, 36765631 and 5520321 respectively.
const photos = [
  { image: planning, small: planningSmall, alt: 'Designer sketching a website layout on paper' },
  { image: creative, small: creativeSmall, alt: 'Two designers reviewing colours and images for a creative brief' },
  { image: sharing, small: sharingSmall, alt: 'Two professionals looking at a smartphone together' },
];

export default function Services() {
  return <div className={styles.overview}>
    <section className="serviceHero"><div className="wrap">
      <h1>Our services<em>.</em></h1>
      <nav aria-label="Jump to a service">{services.map(({id,name}) =>
        <a key={id} href={'#'+id}>{name}<span aria-hidden="true">↓</span></a>)}</nav>
    </div></section>
    {services.map(({id, name, intro, features, detailPath}, i) =>
      <section id={id} key={id} className={'offer ' + (i === 1 ? '' : 'paper')}>
        <div className="wrap">
          <div><h2>{name}</h2><p>{intro}</p>
            {detailPath && <Link className="textLink" href={detailPath}>
              {id === 'leadGen' ? 'Explore Meta Ads management' : 'Explore website design & development'} ↗
            </Link>}
          </div>
          <picture>
            <img src={photos[i].image.src}
              srcSet={photos[i].small.src+' 640w, '+photos[i].image.src+' 1280w'}
              sizes="(max-width:800px) 89vw, 41vw"
              width={photos[i].image.width} height={photos[i].image.height}
              loading={i === 0 ? 'eager' : 'lazy'} alt={photos[i].alt}/>
          </picture>
          <ul>{features.map(item => <li key={item}>{item}</li>)}</ul>
          {id === 'digitalCards'
            ? <Link className="textLink" href="/services/nfc-business-cards">Explore NFC business cards ↗</Link>
            : <Link className="textLink" href="/contact">Discuss {i === 0 ? "a website" : "a campaign"} ↗</Link>}
        </div>
      </section>)}
    <Callout/>
  </div>;
}
