"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MotionConfig } from "motion/react";
import { createContext, useCallback, useContext, useEffect, useRef, type ComponentProps, type MouseEvent } from "react";

type NativeViewTransition = {
  finished: Promise<void>;
  skipTransition?: () => void;
};

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void | Promise<void>) => NativeViewTransition;
};

type NavigateOptions = {
  replace?: boolean;
  scroll?: boolean;
};

type RouteTransitionContextValue = {
  back: (fallback: string) => void;
  navigate: (href: string, options?: NavigateOptions) => void;
};

const RouteTransitionContext = createContext<RouteTransitionContextValue | null>(null);

export function RouteMotion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const pathnameRef = useRef(pathname);
  const lastListingPathRef = useRef(pathname.startsWith("/i/") ? null : pathname);
  const activeTransitionRef = useRef<NativeViewTransition | null>(null);

  useEffect(() => {
    pathnameRef.current = pathname;
    if (!pathname.startsWith("/i/")) lastListingPathRef.current = pathname;
  }, [pathname]);

  const waitForRouteCommit = useCallback((previousPath: string) => new Promise<void>((resolve) => {
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      observer.disconnect();
      window.clearTimeout(timeout);
      resolve();
    };
    const check = () => {
      const renderedPath = document.querySelector<HTMLElement>("[data-route-path]")?.dataset.routePath;
      if (renderedPath && renderedPath !== previousPath && renderedPath === window.location.pathname) {
        finish();
      }
    };

    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-route-path"],
      childList: true,
      subtree: true,
    });
    const timeout = window.setTimeout(finish, 2500);
    check();
  }), []);

  const runTransition = useCallback((update: () => void) => {
    const viewDocument = document as ViewTransitionDocument;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!viewDocument.startViewTransition || reducedMotion) {
      update();
      return;
    }

    activeTransitionRef.current?.skipTransition?.();
    const previousPath = pathnameRef.current;

    document.documentElement.dataset.routeTransitioning = "true";
    const transition = viewDocument.startViewTransition(async () => {
      update();
      await waitForRouteCommit(previousPath);
    });
    activeTransitionRef.current = transition;

    transition.finished
      .catch(() => undefined)
      .finally(() => {
        if (activeTransitionRef.current === transition) activeTransitionRef.current = null;
        delete document.documentElement.dataset.routeTransitioning;
      });
  }, [waitForRouteCommit]);

  useEffect(() => {
    const onHistoryNavigation = (event: PopStateEvent) => {
      if (document.documentElement.dataset.lightboxOpen === "true" || event.state?.recentLightbox) return;
      if (activeTransitionRef.current) return;
      runTransition(() => undefined);
    };
    window.addEventListener("popstate", onHistoryNavigation, { capture: true });
    return () => window.removeEventListener("popstate", onHistoryNavigation, { capture: true });
  }, [runTransition]);

  const navigate = useCallback((href: string, options: NavigateOptions = {}) => {
    if (href === pathnameRef.current) return;
    runTransition(() => {
      const routerOptions = { scroll: options.scroll ?? true };
      if (options.replace) router.replace(href, routerOptions);
      else router.push(href, routerOptions);
    });
  }, [router, runTransition]);

  const back = useCallback((fallback: string) => {
    runTransition(() => {
      if (lastListingPathRef.current) router.back();
      else router.push(fallback);
    });
  }, [router, runTransition]);

  return (
    <RouteTransitionContext.Provider value={{ back, navigate }}>
      <MotionConfig reducedMotion="user" transition={{ ease: [0.16, 1, 0.3, 1] }}>
        <div className="routeFrame" data-route-path={pathname}>{children}</div>
      </MotionConfig>
    </RouteTransitionContext.Provider>
  );
}

export function useRouteTransition() {
  const value = useContext(RouteTransitionContext);
  if (!value) throw new Error("useRouteTransition must be used within RouteMotion");
  return value;
}

type TransitionLinkProps = Omit<ComponentProps<typeof Link>, "href"> & {
  href: string;
  replace?: boolean;
  scroll?: boolean;
};

export function TransitionLink({ href, onClick, replace, scroll, target, ...props }: TransitionLinkProps) {
  const { navigate } = useRouteTransition();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      target === "_blank" ||
      href.startsWith("http") ||
      href.startsWith("mailto:")
    ) return;

    event.preventDefault();
    navigate(href, { replace, scroll });
  };

  return <Link {...props} href={href} replace={replace} scroll={scroll} target={target} onClick={handleClick} />;
}
