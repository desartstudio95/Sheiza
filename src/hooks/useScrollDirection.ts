import { useSyncExternalStore } from 'react';

export type ScrollDirection = 'down' | 'up';

interface ScrollState {
  direction: ScrollDirection;
  scrollY: number;
}

let state: ScrollState = {
  direction: 'down',
  scrollY: typeof window !== 'undefined' ? window.scrollY : 0,
};

let lastY = typeof window !== 'undefined' ? window.scrollY : 0;
let initialized = false;
const listeners = new Set<() => void>();

function notify() {
  for (const listener of listeners) {
    listener();
  }
}

function initScrollListener() {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;
  lastY = window.scrollY;

  const handleScroll = () => {
    const currentY = Math.max(0, window.scrollY);
    const delta = currentY - lastY;

    let nextDirection = state.direction;
    if (currentY <= 12) {
      nextDirection = 'down';
      lastY = currentY;
    } else if (delta > 6) {
      nextDirection = 'down';
      lastY = currentY;
    } else if (delta < -6) {
      nextDirection = 'up';
      lastY = currentY;
    }

    const prevBucket = state.scrollY > 140 ? 2 : state.scrollY > 32 ? 1 : 0;
    const nextBucket = currentY > 140 ? 2 : currentY > 32 ? 1 : 0;

    if (nextDirection !== state.direction || prevBucket !== nextBucket) {
      state = {
        direction: nextDirection,
        scrollY: currentY,
      };
      notify();
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
}

function subscribe(listener: () => void) {
  initScrollListener();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): ScrollState {
  return state;
}

const serverSnapshot: ScrollState = {
  direction: 'down',
  scrollY: 0,
};

export function useScrollMeta(): ScrollState {
  return useSyncExternalStore(subscribe, getSnapshot, () => serverSnapshot);
}

export function useScrollDirection(): ScrollDirection {
  return useScrollMeta().direction;
}
