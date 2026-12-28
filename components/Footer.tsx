import Link from 'next/link';
import AmbrosLogo from './AmbrosLogo';
import { links, address } from './studio';

export function ContactDetails() {
  return <address>
    <a href="tel:+919157778915">+91 91577 78915</a>
    <a href="mailto:ambrosstudioltd@gmail.com">ambrosstudioltd@gmail.com</a>
    <span>{address}</span>
  </address>;
}

export default function Footer() {
  return <footer><div className="wrap">
    <div className="foot">
      <Link href="/" aria-label="Ambros Studio home"><AmbrosLogo height={58}/></Link>
      <nav aria-label="Footer">{links.map(([url,label]) => <Link key={url} href={url}>{label}</Link>)}</nav>
      <ContactDetails/>
    </div>
    <div className="social">
      <span>© {new Date().getFullYear()} AMBROS STUDIO</span>
      <a href="https://www.instagram.com/ambros.studio">Instagram</a>
      <a href="https://www.facebook.com/share/p/1HrAAE5Yjf/">Facebook</a>
      <a href="https://x.com/ambrosstudio">X</a>
      <a href="#main">Back to top ↑</a>
    </div>
  </div></footer>;
}
