import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  search: '',
  navigate: () => {},
});

function normalizePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  const cleaned = rawPath.replace(/\/+$/, '');
  return cleaned || '/';
}

function easeOutQuart(t: number): number {
  return 1 - Math.pow(1 - t, 4);
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname: normalizePath(window.location.pathname),
    search: window.location.search,
  }));

  const scrollRafRef = useRef<number | null>(null);

  const cancelActiveScroll = useCallback(() => {
    if (scrollRafRef.current !== null) {
      window.cancelAnimationFrame(scrollRafRef.current);
      scrollRafRef.current = null;
    }
  }, []);

  const smoothScrollToY = useCallback(
    (targetY: number, duration = 680) => {
      cancelActiveScroll();

      const prefersReduced = window.matchMedia?.(
        '(prefers-reduced-motion: reduce)'
      ).matches;

      if (prefersReduced || Math.abs(window.scrollY - targetY) < 4) {
        window.scrollTo({ top: targetY, behavior: 'auto' });
        return;
      }

      const startY = window.scrollY;
      const delta = targetY - startY;
      const startTime = performance.now();

      const cancelOnUserInput = () => {
        cancelActiveScroll();
        cleanupListeners();
      };

      const cleanupListeners = () => {
        window.removeEventListener('wheel', cancelOnUserInput);
        window.removeEventListener('touchstart', cancelOnUserInput);
      };

      window.addEventListener('wheel', cancelOnUserInput, { passive: true });
      window.addEventListener('touchstart', cancelOnUserInput, { passive: true });

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const eased = easeOutQuart(progress);
        window.scrollTo(0, startY + delta * eased);

        if (progress < 1) {
          scrollRafRef.current = window.requestAnimationFrame(step);
        } else {
          scrollRafRef.current = null;
          cleanupListeners();
        }
      };

      scrollRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelActiveScroll]
  );

  useEffect(() => {
    const handlePopState = () => {
      setLocationState({
        pathname: normalizePath(window.location.pathname),
        search: window.location.search,
      });
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      cancelActiveScroll();
      window.removeEventListener('popstate', handlePopState);
    };
  }, [cancelActiveScroll]);

  const navigate = useCallback(
    (to: string) => {
      const [pathPart, searchPart] = to.split('?');
      const [cleanPath, hashPart] = pathPart.split('#');
      const targetPath = normalizePath(cleanPath || '/');
      const targetSearch = searchPart ? `?${searchPart}` : '';
      const fullUrl = `${targetPath}${targetSearch}${hashPart ? `#${hashPart}` : ''}`;

      if (
        window.location.pathname !== targetPath ||
        window.location.search !== targetSearch
      ) {
        window.history.pushState({}, '', fullUrl);
      }

      setLocationState({
        pathname: targetPath,
        search: targetSearch,
      });

      if (hashPart) {
        requestAnimationFrame(() => {
          const el = document.getElementById(hashPart);
          if (el) {
            const top = Math.max(
              0,
              el.getBoundingClientRect().top + window.scrollY - 80
            );
            smoothScrollToY(top, 720);
          }
        });
      } else {
        smoothScrollToY(0, 680);
      }
    },
    [smoothScrollToY]
  );

  return (
    <RouterContext.Provider
      value={{
        pathname: locationState.pathname,
        search: locationState.search,
        navigate,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}
