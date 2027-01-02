// Pexels License: phone use #3778520.
import profile from './profile1400.webp';
import profileSmall from './profile640.webp';
import Link from 'next/link';
import IdentityPreview from '@/components/IdentityPreview';
import { demo } from '@/components/studio';
import { pageMetadata, siteUrl } from '../../seo';
import s from './product.module.css';

const path = '/services/nfc-business-cards';
const description = 'Explore custom metal NFC business cards with laser engraving, QR code sharing and an editable digital profile. Flip the Ambros Studio card and request a demo.';
export const metadata = pageMetadata(path, 'Custom Metal NFC Business Cards with QR Codes | Ambros Studio', description);
const service = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Custom metal NFC business cards and digital profiles',
  provider: { '@type': 'Organization', '@id': siteUrl + '/#organization' },
  url: siteUrl + path, description, image: siteUrl + '/assets/studio-front.webp',
};

const questions = [
  ['What if the phone doesn’t support NFC?', 'Scan the QR code with the phone’s camera or share the profile link. Opening the profile needs an internet connection.'],
  ['Do I need an app?', 'No. The profile opens in the phone’s browser.'],
  ['What can I personalise?', 'Choose the engraving for your matte stainless steel card and the contact details shown on your profile.'],
  ['Can I change my phone number?', 'Yes. Contact our team to update your profile. The engraving and previously saved contacts stay the same.'],
  ['How much does a card cost?', 'Tell us how many cards you need and what you’d like engraved for a personalised quote.'],
];

function Action({ enquiry = false }) {
  return <Link href={enquiry ? '/contact' : demo} className={s.action}>
    {enquiry ? 'Ask for a quote' : 'Request a demo'}
    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 19 19 5M5 5h14v14"/></svg>
  </Link>;
}

export default function NfcCards() {
  return <div className={s.page}>
    <section className={s.hero}>
      <div className="wrap">
        <div>
          <h1>Tap. Share. <br/>Connect.</h1>
          <p>A modern business card that shares your contact details with a simple tap or QR scan.</p>
          <Action />
        </div>
        <IdentityPreview />
      </div>
    </section>
    <section className={'wrap '+s.guide}>
      <img className={s.photo} src={profile.src} srcSet={profileSmall.src+' 640w, '+profile.src+' 1400w'}
        sizes="(max-width:820px) 89vw, 46vw" width={profile.width} height={profile.height} loading="lazy"
        alt="A professional checking a smartphone outside an office" />
      <div>
        <h2>How it works.</h2>
        <ol className={s.steps}>
          <li>Carry your NFC business card.</li>
          <li>Tap it on a compatible smartphone or let someone scan the QR code.</li>
          <li>They open your digital profile and can save your contact details.</li>
        </ol>
        <a className={s.link} href="https://ambrosstudio.com/c/identity">View the studio profile ↗</a>
      </div>
    </section>
    <section className={'wrap '+s.faq}>
      <h2>Before you order.</h2>
      <div>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
    <section className={s.order}><div className="wrap">
      <h2>Make it yours.</h2>
      <div><p>Share your name, brand and the number of cards you need.</p>
        <Action enquiry />
      </div>
    </div></section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(service)}}/>
  </div>;
}
