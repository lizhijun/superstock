'use client';

import { useEffect, useState } from 'react';
import { Icon } from './icon';

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.getAttribute('data-theme') === 'dark');
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {}
  };

  return (
    <button className="icon-btn" onClick={toggle} title="切换主题" aria-label="Toggle theme">
      <Icon name={dark ? 'sun' : 'moon'} size={16} />
    </button>
  );
}
