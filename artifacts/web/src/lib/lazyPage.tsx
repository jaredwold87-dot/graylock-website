import { lazy, useState, type ComponentType } from "react";

type PageModule = { default: ComponentType<any> };

/**
 * React.lazy that can be loaded ahead of the first render. A prerendered page
 * must have its code ready before React takes over, or the finished HTML would
 * be replaced by the loading fallback for a moment.
 */
export function lazyPage(load: () => Promise<PageModule>) {
  let Loaded: ComponentType<any> | undefined;
  const preload = () => load().then((m) => {
    Loaded = m.default;
    return m;
  });
  const Lazy = lazy(preload);
  function Page(props: any) {
    // Pinned per mount, so a page is never remounted when its code arrives.
    const [Component] = useState<ComponentType<any>>(() => Loaded ?? Lazy);
    return <Component {...props} />;
  }
  return Object.assign(Page, { preload });
}
