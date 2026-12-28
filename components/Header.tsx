'use client';

import Link, { useLinkStatus } from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import ThemeToggle from './ThemeToggle';
import AmbrosLogo from './AmbrosLogo';
import { links, demo } from './studio';

function Pending() {
  const { pending } = useLinkStatus();
  return pending ? <span className="pending" role="status" aria-label="Loading page"/> : null;
}

export default function Header() {
  const path = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const desktop = matchMedia('(min-width: 801px)');
    const close = () => menu.current?.close();
    close();
    desktop.addEventListener('change', close);
    return () => desktop.removeEventListener('change', close);
  }, [path]);
  const navigation = links.map(([href, label]) =>
    <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}
      onClick={event => {
        menu.current?.close();
        if (path === href && !location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
          event.preventDefault();
          window.scrollTo({top: 0});
        }
      }}>{label}<Pending/></Link>);
  const booking = (
    <a className="booking" href={demo} target="_blank" rel="noopener noreferrer"
      onClick={() => menu.current?.close()}>
      Book a demo
      <span aria-hidden="true"><svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <path d="M4 16 16 4M5 4h11v11" stroke="currentColor" strokeWidth="1.7"/>
      </svg></span>
    </a>
  );
  return <header>
    <a className="skip" href="#main">Skip to content</a>
    <div className="wrap bar">
      <Link href="/" aria-label="Ambros Studio home"><AmbrosLogo height={54}/></Link>
      <nav aria-label="Main">{navigation}</nav>
      <div className="barTools"><ThemeToggle/>{booking}</div>
      <button className="toggle" aria-label="Open menu" aria-haspopup="dialog" onClick={() => menu.current?.showModal()}><span aria-hidden="true"/></button>
    </div>
    <dialog ref={menu} aria-label="Main menu">
      <div className="menuTop">
        <AmbrosLogo height={40}/>
        <ThemeToggle/>
        <button className="toggle" aria-label="Close menu" onClick={() => menu.current?.close()}><span aria-hidden="true"/></button>
      </div>
      <nav aria-label="Mobile">{navigation}</nav>
      {booking}
    </dialog>
  </header>;
}
