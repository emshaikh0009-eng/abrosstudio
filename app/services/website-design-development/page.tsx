import Presentation from './Presentation';
import code from './development.webp';
import Link from 'next/link';
import { pageMetadata, siteUrl } from '../../seo';
import styles from './website.module.css';

const path = '/services/website-design-development';
const description = 'Explore custom website design and development for small businesses, including mobile layouts, WhatsApp enquiries and SEO. Discuss your project with Ambros Studio.';

export const metadata = pageMetadata(
  path,
  'Custom Website Design & Development | Ambros Studio',
  description,
);

const service = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: 'Website design and development',
  url: siteUrl + path,
  description,
  provider: { '@type': 'Organization', '@id': siteUrl + '/#organization', name: 'Ambros Studio' },
};

const inclusions = [
  ['Custom layouts', 'We organise your services, photography and contact options around the questions customers ask before they buy.'],
  ['Mobile performance', 'We size images for the screen, keep pages lightweight and make navigation easy to use with one hand.'],
  ['WhatsApp enquiries', 'A customer can start a message with the service already filled in, edit it or call your team directly.'],
  ['Search essentials', 'Each page gets a descriptive title and clear headings, with structured business information where relevant.'],
];

const steps = [
  ['Plan the pages', 'Together we map what customers need to know, which pages to build and where an enquiry should go.'],
  ['Design and develop', 'We turn that plan into responsive layouts with your content, photography and contact options.'],
  ['Test and launch', 'We check different screen sizes and follow each enquiry path before publishing the website.'],
];

const questions = [
  ['How long does a custom website take?', 'Our typical timeline is 7 to 14 days. The number of pages, features and availability of your content affect the schedule.'],
  ['What should we prepare for the first conversation?', 'Bring a short description of your business, the services you want to promote and the questions customers ask most. If you have a logo, photos or an existing website, share those too.'],
  ['Do we need a separate page for every service?', 'Only when the services answer different customer needs. If two offers have similar details and the same next step, it can be easier to compare them on one page.'],
  ['Can we work together remotely?', 'Yes. Our team is based in Surat and works with businesses across India. Tell us about your project by phone, email or WhatsApp.'],
  ['Can customers call instead of using WhatsApp?', 'Yes. A tap-to-call link opens the phone dialler. You can also offer an email link for customers who prefer to send a longer brief.'],
];

function Enquiry({ secondary = false }) {
  return <Link href="/contact" className={secondary ? styles.secondary : styles.primary}>
    {secondary ? 'Discuss the scope' : 'Discuss your website'}
    <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M5 19 19 5M5 5h14v14" />
    </svg>
  </Link>;
}

export default function WebsiteDevelopment() {
  return <div className={styles.page}>
    <section className={styles.hero}>
      <div className="wrap">
        <div className={styles.lead}>
          <h1>Website <br/>design &amp; <br/>development.</h1>
          <p>We build custom business websites that help people compare your services and reach your team in a few taps.</p>
          <Enquiry />
        </div>
        <Presentation />
      </div>
    </section>

    <section className={'wrap ' + styles.project}>
      <div className={styles.intro}>
        <h2>What’s included.</h2>
        <p>A single page can introduce a small business. A wider range of services may need a page for each. We design both around how customers choose.</p>
      </div>
      <div className={styles.features}>
        {/* Pexels 196644, from the studio's existing licensed library. */}
        <img src="/assets/studio-sketch-640.webp"
          srcSet="/assets/studio-sketch-640.webp 640w, /assets/studio-sketch-1280.webp 1280w"
          sizes="(max-width: 760px) 89vw, 48vw" width="1280" height="853"
          alt="Paper wireframes mapping website layouts beside a phone" />
        <div>{inclusions.map(([title, copy]) =>
          <div key={title} className={styles.item}><h3>{title}</h3><p>{copy}</p></div>
        )}</div>
      </div>
    </section>

    <section className={styles.process}>
      <div className="wrap">
        <h2>From brief to launch.</h2>
        <div className={styles.steps}>{steps.map(([title, copy], i) =>
          <div key={title}><span aria-hidden="true">0{i + 1}</span><h3>{title}</h3><p>{copy}</p></div>
        )}</div>
      </div>
    </section>

    <section className={'wrap ' + styles.scope}>
      <div>
        <h2>What shapes the cost?</h2>
        <p>Cost depends on the number of distinct layouts, the features you need and how much content is ready.</p>
        <p>For example, a WhatsApp link takes less work than separate enquiry forms for several departments.</p>
        <Enquiry secondary />
      </div>
      {/* Unsplash https://images.unsplash.com/photo-1461749280684-dccba630e2f6 */}
      <img src={code.src} width={code.width} height={code.height} loading="lazy" alt="Close-up of a developer’s screen showing website code" />
    </section>

    <section className={'wrap ' + styles.questions}>
      <h2>Common questions.</h2>
      <div className={styles.faq}>{questions.map(([question, answer]) =>
        <details key={question}><summary>{question}</summary><p>{answer}</p></details>
      )}</div>
    </section>

    <section className={styles.close}>
      <div className="wrap">
        <h2>What should your website do?</h2>
        <Enquiry />
      </div>
    </section>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(service).replace(/</g, '\\u003c') }} />
  </div>;
}
