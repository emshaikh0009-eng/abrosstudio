'use client';

import { useState } from 'react';
import { services } from './StudioSections';

export default function ServiceAccordion() {
  const [active, setActive] = useState<string | null>(services[0].id);

  return (
    <div className="service-list">
      {services.map(({ id, name, intro, detailPath }, index) => {
        const open = active === id;
        return (
          <article key={id} className={open ? 'service is-open' : 'service'}>
            <button type="button" className="service-head" aria-expanded={open}
              id={'trigger-' + id} aria-controls={'panel-' + id}
              onClick={() => setActive(current => current === id ? null : id)}>
              <span className="service-num">0{index + 1}</span>
              <span className="service-name">{name}</span>
              <span className="service-icon" aria-hidden="true">
                <span className="service-action">{open ? 'Collapse' : 'Expand'}</span>
              </span>
            </button>
            <div className="service-body" role="region" aria-labelledby={'trigger-' + id} id={'panel-' + id} inert={!open}>
              <div className="service-content">
                <p>{intro}</p>
                <a className="textLink" href={detailPath ?? '/services#' + id}>
                  {id === 'leadGen' ? 'Explore Meta Ads' : detailPath ? 'Explore website design' : 'Explore service'} ↗
                </a>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
