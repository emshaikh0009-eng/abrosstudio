'use client';

export default function ThemeToggle() {
  return <button className="themeToggle" onClick={() => {
    const root = document.documentElement;
    const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    root.dataset.theme = theme;
    try { localStorage.setItem('ambros-theme', theme); } catch { /* Storage disabled */ }
  }}>
    <span className="toLight"><span className="srOnly">Switch to light theme</span>
      <svg aria-hidden="true" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/>
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>
    </span>
    <span className="toDark"><span className="srOnly">Switch to dark theme</span>
      <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/></svg>
    </span>
  </button>;
}
