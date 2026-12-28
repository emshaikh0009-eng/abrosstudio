import type { Metadata } from 'next';
import { Principles, Callout } from '@/components/StudioSections';

export const metadata: Metadata = {
  title: 'About Our Team & Vision | Ambros Studio Surat',
  description:
    'Discover Ambros Studio in Surat, Gujarat. Learn about our multidisciplinary digital studio, commitment to craft, and dedicated team approach.',
};

export default function About() {
  return <>
    <section className="studioPage"><div className="wrap">
      <h1>Based in Surat.<br/><em>Built as a team.</em></h1>
      <div className="split story"><div><img src="/assets/ambros-digital-card-showcase.jpg" alt="Ambros Studio metal NFC business card"/><h2>CRAFTED WITH PURPOSE.</h2></div>
        <div><p>Ambros Studio brings designers, developers and advertising specialists together to help local businesses build a distinct online presence.</p>
        <p>We start with how your customers find you. From a Facebook ad to a mobile website to a WhatsApp enquiry, our team designs each step around what people need to know next.</p></div>
      </div>
    </div></section>
    <Principles/><Callout/>
  </>;
}
