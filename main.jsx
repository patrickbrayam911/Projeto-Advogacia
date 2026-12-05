import React from 'react';
import { flushSync } from 'react-dom';
import { createRoot } from 'react-dom/client';
import FadeContent from './FadeContent.jsx';

// React Bits: https://github.com/DavidHDev/react-bits — license in react-bits.LICENSE.
// The React copy is rendered synchronously next to the original, and only then is the original
// removed, so the block never collapses to zero height (that collapse caused layout shift on mobile).
for (const selector of ['.hero-art', '.about-visual']) {
  const original = document.querySelector(selector);
  const mount = document.createElement('div');
  mount.style.display = 'contents';
  const content = original.innerHTML;
  const className = original.className;
  const hidden = original.getAttribute('aria-hidden');
  original.style.display = 'none';
  original.before(mount);
  flushSync(() => {
    createRoot(mount).render(
      <FadeContent className={className} duration={1.2} blur={4} aria-hidden={hidden || undefined}>
        <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: content }} />
      </FadeContent>
    );
  });
  original.remove();
}
