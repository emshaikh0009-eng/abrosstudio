import type { Metadata } from 'next';
import ContactForm from '@/components/ContactForm';
import { ContactDetails } from '@/components/Footer';
import { demo } from '@/components/studio';

export const metadata: Metadata = {
  title: 'Contact Studio | Book a Demo | Ambros Studio Surat',
  description:
    'Get in touch with Ambros Studio in Surat, Gujarat. Discuss custom web design, Meta ad campaigns, or digital metal NFC business cards with our team.',
};

export default function Contact() {
  return <section className="enquiry"><div className="wrap">
    <div className="split contact">
      <div>
        <h1>Let’s <em>talk.</em></h1>
        <p>Tell us what you’re planning. Reach our Surat team directly or start an enquiry on WhatsApp.</p>
        <ContactDetails/><a className="textLink" href={demo}>Book a WhatsApp demo ↗</a>
      </div>
      <ContactForm/>
    </div>
    <iframe title="Ambros Studio location in Surat" loading="lazy" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14884.287848604724!2d72.79836371285408!3d21.14954483783935!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04e0e56d7825d%3A0xe54d922a96a3cfbf!2sAlthan%2C%20Surat%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"/>
  </div></section>;
}
