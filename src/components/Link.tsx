import { forwardRef, type AnchorHTMLAttributes, type MouseEvent } from 'react';

/** Fired after in-app navigation; back and forward use the browser's popstate. */
export const NAVIGATED = 'app:navigated';

export function navigate(to: string) {
  window.history.pushState(null, '', to);
  window.dispatchEvent(new CustomEvent(NAVIGATED));
}

/** Internal link: real anchor, client-side navigation for plain clicks. */
export const Link = forwardRef<HTMLAnchorElement, AnchorHTMLAttributes<HTMLAnchorElement>>(
  function Link({ onClick, href = '/', ...props }, ref) {
    const handle = (event: MouseEvent<HTMLAnchorElement>) => {
      onClick?.(event);
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      navigate(href);
    };
    return <a ref={ref} href={href} onClick={handle} {...props} />;
  },
);
