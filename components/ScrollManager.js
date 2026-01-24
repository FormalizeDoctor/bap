import useRouteLoader from '../hooks/useRouteLoader';
import useScrollRestoration from '../hooks/useScrollRestoration';

/**
 * Centralizes scroll restoration and shows a lightweight loader during navigation.
 * - Resets scroll to top (or hash target) after route transitions.
 * - Respects browser scrollRestoration while preventing jumpy default behaviour.
 */
export default function ScrollManager() {
  const scrollToUrl = useScrollRestoration();
  const isNavigating = useRouteLoader({ onComplete: scrollToUrl });

  return isNavigating ? (
    <div className="page-loader" aria-hidden="true">
      <div className="page-loader__bar" />
    </div>
  ) : null;
}
