import Link from 'next/link';
import { pageMetadata, siteUrl } from '../../seo';
import s from './campaign.module.css';
// Pexels License — smartphone production #7669755 and planning #17724732.
import filming from './filming1400.webp';
import filmingSmall from './filming640.webp';
import planning from './planning1400.webp';
import planningSmall from './planning640.webp';

const path = '/services/meta-ads-management';
const description = 'Explore Meta Ads management for Facebook and Instagram, from audience selection and creative testing to click-to-WhatsApp ads. Discuss your campaign with Ambros Studio.';
export const metadata = pageMetadata(path, 'Meta Ads Management for Facebook & Instagram | Ambros Studio', description);
const service = {
  '@context': 'https://schema.org', '@type': 'Service',
  name: 'Meta Ads management', url: siteUrl + path, description,
  provider: { '@type': 'Organization', '@id': siteUrl + '/#organization' },
};

const questions = [
  ['Should I advertise on Facebook or Instagram?', 'Start with where your customers spend time. If you’re unsure, we can test both and compare the enquiries that come in.'],
  ['Can I advertise only in the areas I serve?', 'Yes. Tell us which neighbourhoods or PIN codes you cover so we can plan location targeting around your service area.'],
  ['Do I need a website to get enquiries?', 'A click-to-WhatsApp ad can take someone straight into a chat. A website is useful when customers need more detail before they decide.'],
  ['Can we use photos and videos we already have?', 'Share material you have permission to use. We’ll review what suits the offer and where new artwork or a short reel might help.'],
  ['How will we know if the ads are working?', 'Compare what you spend with the number of relevant enquiries. Tell us which conversations turned into serious interest so we can refine the next test.'],
];

function Enquire() {
  return <Link className={s.button} href="/contact">Discuss your campaign
    <svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M5 19 19 5M5 5h14v14"/></svg>
  </Link>;
}

export default function MetaAds() {
  return <div className={s.page}>
    <section className={s.hero}><div className={'wrap '+s.grid}>
      <div>
        <h1>Reach the right people on Facebook and Instagram.</h1>
        <p>Meta Ads are paid posts and videos that introduce your business to people beyond your followers. We plan, create and manage them around the enquiries you want.</p>
        <Enquire />
      </div>
      <img src={filming.src} srcSet={filmingSmall.src+' 640w, '+filming.src+' 1400w'} sizes="(max-width:800px) 89vw, 43vw" width={filming.width} height={filming.height} fetchPriority="high" alt="A smartphone on a tripod filming a cooking demonstration in a sunlit kitchen" />
    </div></section>

    <section className={'wrap '+s.plan}>
      <h2>How we manage your Meta Ads.</h2>
      <div className={s.grid}>
        <img src={planning.src} srcSet={planningSmall.src+' 640w, '+planning.src+' 1400w'} sizes="(max-width:800px) 89vw, 43vw" width={planning.width} height={planning.height} loading="lazy" alt="Two people mapping out a plan with notes on a whiteboard" />
        <div>
          <h3>Choose the audience</h3>
          <p>We start with what you sell, who needs it and where you work. That guides the campaign goal and the areas and audiences we select.</p>
          <h3>Build the ad</h3>
          <p>We pair a clear offer with artwork or a short reel, write the message and set up the ad on Facebook, Instagram or both.</p>
          <h3>Test and adjust</h3>
          <p>We compare different images, opening lines or audiences. Your feedback on enquiry quality helps us decide what to change next.</p>
        </div>
      </div>
    </section>

    <section className={s.chat}><div className={'wrap '+s.grid}>
      <div><h2>From an ad to a WhatsApp chat.</h2>
        <p>With click-to-WhatsApp ads, someone can tap your ad and ask a question without filling out a form. They choose what to send. Your team replies directly.</p>
      </div>
      <figure className={s.example}>
        <figcaption>Example enquiry</figcaption>
        <div><svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="4" width="26" height="24" rx="3"/><circle cx="11" cy="12" r="2.5"/><path d="m4 24 8-6 4 3 6-8 7 9"/></svg>
          <span>Facebook or Instagram ad</span></div>
        <div><svg viewBox="0 0 32 32" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 3 27 15 17 17 13 28Z"/></svg>
          <span>Tap “Send WhatsApp message”</span></div>
        <blockquote>Hi, are you available this Saturday?</blockquote>
      </figure>
    </div></section>

    <section className={'wrap '+s.budget}>
      <h2>What do you pay for?</h2>
      <div><h3>Ad spend</h3><p>This is the budget for Meta to show your ads. Your service area, audience and campaign length help shape the amount.</p></div>
      <div><h3>Management fees</h3><p>Ambros Studio’s fee covers the agreed work, such as creative production, setup and testing. We discuss this separately from ad spend.</p>
        <Link className={s.secondary} href="/contact">Ask about your budget ↗</Link></div>
    </section>

    <section className={'wrap '+s.questions}>
      <h2>Before you start.</h2>
      <div>{questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    </section>
    <section className={s.close}><div className="wrap">
      <div><h2>What would you like to promote?</h2><p>Tell us about your offer, who you want to reach and the budget you have in mind.</p></div>
      <Enquire />
    </div></section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(service)}}/>
  </div>;
}
