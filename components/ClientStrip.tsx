import s from './ClientStrip.module.css';

const clients = [
  ['amir', 'Amir Ecom'],
  ['atg', 'ATG Study Abroad — Across The Globe'],
  ['raftcon', 'Raftcon Construction & Developer'],
  ['elan', 'Élan Studio'],
  ['shrisha', 'Shrisha Creation'],
  ['namah', 'Namah Farm'],
];

export default function ClientStrip() {
  return <aside className={s.strip} aria-label="Our clients">
    <div className={s.track}>
      {[false, true].map(copy =>
        <div key={String(copy)} className={s.sequence} aria-hidden={copy}>
          {clients.map(([file, name]) =>
            <div key={file} className={s.slot}>
              <span role="img" aria-label={name} className={s[file]}
                style={{ maskImage: `url(/clients/${file}.webp)`, WebkitMaskImage: `url(/clients/${file}.webp)` }} />
            </div>
          )}
        </div>
      )}
    </div>
  </aside>;
}
