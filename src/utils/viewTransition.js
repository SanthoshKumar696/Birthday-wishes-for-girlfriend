import { flushSync } from 'react-dom';

/**
 * Navigates between SPA views using the View Transitions API with directional types
 * ('forward' or 'backward') and progressive-enhancement fallback for unsupported browsers.
 * Also handles mandatory accessibility focus routing after the transition finishes.
 */
export function transitionToStep(updateState, direction = 'forward', focusHeadingId = 'step-heading') {
  const focusTarget = () => {
    requestAnimationFrame(() => {
      const heading = document.getElementById(focusHeadingId);
      if (heading) {
        heading.focus({ preventScroll: true });
      }
    });
  };

  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (typeof document === 'undefined' || !document.startViewTransition || prefersReduced) {
    updateState();
    focusTarget();
    return;
  }

  try {
    const transition = document.startViewTransition({
      update: () => {
        flushSync(() => {
          updateState();
        });
      },
      types: [direction],
    });
    transition.finished.finally(focusTarget);
  } catch {
    // Fallback for browsers supporting startViewTransition(callback) without options object
    const transition = document.startViewTransition(() => {
      flushSync(() => {
        updateState();
      });
    });
    transition.finished.finally(focusTarget);
  }
}
