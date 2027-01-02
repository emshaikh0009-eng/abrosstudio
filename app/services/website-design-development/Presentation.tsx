'use client';

import { useState, type PointerEvent } from 'react';
import desktop from './desktop.jpg';
import mobile from './mobile.jpg';
import styles from './website.module.css';

const views = ['Both', 'Desktop', 'Mobile'] as const;

function tilt(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || !window.matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover)').matches) return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--yaw', ((event.clientX - rect.left) / rect.width - .5) * 7 + 'deg');
  el.style.setProperty('--pitch', (.5 - (event.clientY - rect.top) / rect.height) * 6 + 'deg');
}

export default function Presentation() {
  const [view, setView] = useState<typeof views[number]>('Both');
  return <div className={styles.showcase}>
    <div className={styles.stage} data-view={view} onPointerMove={tilt}
      onPointerLeave={({currentTarget}) => {
        currentTarget.style.removeProperty('--yaw');
        currentTarget.style.removeProperty('--pitch');
      }}>
      <div className={styles.browser} aria-hidden={view === 'Mobile'}>
        <div aria-hidden="true">ambrosstudio.com</div>
        <img src={desktop.src} width={desktop.width} height={desktop.height} fetchPriority="high"
          alt="Ambros Studio desktop homepage with the service navigation and project enquiry side by side with a wireframe sketch" />
      </div>
      <div className={styles.phone} aria-hidden={view === 'Desktop'}>
        <img src={mobile.src} width={mobile.width} height={mobile.height}
          alt="Ambros Studio mobile homepage with a full-width Start a project button below the headline" />
      </div>
    </div>
    <div className={styles.switcher} role="group" aria-label="Preview our homepage layout">
      {views.map(name => <button type="button" key={name} aria-pressed={view === name}
        onClick={() => setView(name)}>{name}</button>)}
    </div>
  </div>;
}
