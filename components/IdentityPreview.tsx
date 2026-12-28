'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';

// Static studio artwork shared by the public previews.
export default function IdentityPreview() {
  const [back, setBack] = useState(false);
  const tilt = useRef<HTMLSpanElement>(null);
  return <div className="identityStage">
    <button type="button" aria-label="Show reverse of Ambros Studio demo card"
      aria-pressed={back} onClick={() => setBack(value => !value)}
      onPointerMove={event => {
        if (event.pointerType === 'touch' || !tilt.current ||
            matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const box = event.currentTarget.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - .5;
        const y = (event.clientY - box.top) / box.height - .5;
        tilt.current.style.transform = `rotateX(${-12*y}deg) rotateY(${16*x}deg)`;
      }}
      onPointerLeave={() => { if (tilt.current) tilt.current.style.transform = ''; }}>
      <span className="floatCard"><span ref={tilt} className="tiltCard">
        <span className="flipCard">
          <span className="face"><Image src="/assets/studio-front.webp" fill sizes="(max-width: 520px) 80vw, 460px" alt="" /></span>
          <span className="face reverse">
            <Image src="/assets/identity/nfc-back.png" fill unoptimized alt="" />
          </span>
        </span>
      </span></span>
    </button>
    <span>{back ? <a href="https://ambrosstudio.com/c/identity">Open studio identity ↗</a> : 'Tap or click to flip ↻'}</span>
  </div>;
}
