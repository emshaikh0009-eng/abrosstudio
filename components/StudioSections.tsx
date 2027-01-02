import Link from 'next/link';

export const services = [
  { id: 'webDesign', name: 'Website design & development',
    detailPath: '/services/website-design-development',
    intro: 'We build custom websites around the way your customers browse, compare and get in touch.',
    features: ['Responsive layouts designed for mobile first', 'WhatsApp enquiries with prefilled messages', 'Local SEO and structured data', 'Lightweight pages tuned for fast loading'] },
  { id: 'leadGen', name: 'Meta advertising',
    detailPath: '/services/meta-ads-management',
    intro: 'Reach local customers on Instagram and Facebook and bring them straight into a WhatsApp conversation.',
    features: ['Audience targeting by neighbourhood, PIN code and demographics', 'Campaign artwork and video reels', 'Click-to-WhatsApp ads', 'A/B testing of creative ideas and audiences'] },
  { id: 'digitalCards', name: 'Digital business cards',
    intro: 'Pair a shareable web profile with a laser-engraved stainless steel NFC card.',
    features: ['Matte metal finish with custom engraving', 'Tap to share on NFC-enabled phones without an app', 'QR code for camera-based sharing', 'Update contact details and social links without reprinting'] }
];

export function Callout() {
  return <section className="cta"><div className="wrap">
    <h2>What do you<br/>have in mind?</h2>
    <Link className="btn" href="/contact">Start a conversation ↗</Link>
  </div></section>;
}

export function Principles() {
  return <section className="paper"><div className="wrap split principles">
    <div className="processVisual">
      <h2>How we work.</h2>
      <img src="/assets/studio-sketch-640.webp"
        srcSet="/assets/studio-sketch-640.webp 640w, /assets/studio-sketch-1280.webp 1280w"
        sizes="(max-width: 800px) 90vw, 41vw" width={640} height={427}
        loading="lazy" decoding="async" alt="Website layout sketched in a notebook" />
    </div>
    <div>{[
      ['Direct collaboration', 'Work directly with our creative and technical team from the first conversation through launch.'],
      ['Local knowledge', 'We design around how people find local businesses, browse on their phones and ask questions on WhatsApp.'],
      ['Focused delivery', 'We limit concurrent projects to give each one our full attention. Our typical custom website timeline is 7 to 14 days.']
    ].map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
  </div></section>;
}
