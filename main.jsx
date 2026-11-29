import React from 'react';
import { createRoot } from 'react-dom/client';
import FadeContent from './FadeContent.jsx';

// React Bits: https://github.com/DavidHDev/react-bits — license in react-bits.LICENSE.
for (const selector of ['.hero-art', '.about-visual']) {
  const original = document.querySelector(selector);
  const mount = document.createElement('div');
  mount.style.display = 'contents';
  const content = original.innerHTML;
  const className = original.className;
  const hidden = original.getAttribute('aria-hidden');
  original.replaceWith(mount);
  createRoot(mount).render(
    <FadeContent className={className} duration={1.2} blur={4} aria-hidden={hidden || undefined}>
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: content }} />
    </FadeContent>
  );
}
