
"use client";

import { useEffect } from 'react';

/**
 * A hook that uses IntersectionObserver to reveal elements as they enter the viewport.
 * It also uses MutationObserver to automatically detect and observe new .reveal-on-scroll
 * elements added to the DOM dynamically (e.g., from Firestore data).
 */
export function useScrollReveal() {
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Once revealed, we can stop observing this specific element
          intersectionObserver.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const observeElements = () => {
      const revealElements = document.querySelectorAll('.reveal-on-scroll:not(.visible)');
      revealElements.forEach((el) => intersectionObserver.observe(el));
    };

    // Initial scan of the DOM
    observeElements();

    // Watch for new elements being added to the DOM
    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      intersectionObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []);
}
