import { useEffect, useId, useRef, useState } from "react";
import Button from "../ui/Button.jsx";

function Header({
  activeRoute,
  brandName,
  className = "",
  ctaHref,
  ctaLabel,
  ctaOnClick,
  homeHref = "#overview",
  logo,
  navigationLinks = [],
}) {
  const navigationId = useId();
  const menuButtonRef = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentRoute, setCurrentRoute] = useState(
    activeRoute ?? homeHref,
  );
  const selectedRoute = activeRoute ?? currentRoute;

  useEffect(() => {
    if (activeRoute) {
      return undefined;
    }

    function syncRoute() {
      setCurrentRoute(window.location.hash || homeHref);
    }

    window.addEventListener("hashchange", syncRoute);
    return () => window.removeEventListener("hashchange", syncRoute);
  }, [activeRoute, homeHref]);

  useEffect(() => {
    if (!isMenuOpen) {
      return undefined;
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        // Return keyboard focus to the menu control after dismissing navigation.
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isMenuOpen]);

  function handleNavigation(href) {
    if (!activeRoute) {
      setCurrentRoute(href);
    }
    setIsMenuOpen(false);
  }

  function renderLogo() {
    if (typeof logo === "string") {
      return <img alt={brandName} className="h-9 w-auto" src={logo} />;
    }

    return logo || (
      <span className="text-xl font-semibold tracking-tight text-slate-950">
        {brandName}
      </span>
    );
  }

  const cta = ctaLabel && (
    <Button
      className="w-full md:w-auto"
      href={ctaHref}
      onClick={ctaOnClick}
      size="sm"
    >
      {ctaLabel}
    </Button>
  );

  return (
    <header
      className={`sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur ${className}`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-8 lg:px-12">
        <a
          aria-label={`${brandName} home`}
          className="inline-flex min-w-0 items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-700"
          href={homeHref}
          onClick={() => handleNavigation(homeHref)}
        >
          {renderLogo()}
        </a>

        <nav
          aria-label="Main navigation"
          className={`absolute left-0 right-0 top-full border-b border-slate-200 bg-white px-5 py-4 shadow-lg shadow-slate-900/5 transition-[opacity,transform,visibility] duration-200 sm:px-8 md:static md:border-0 md:bg-transparent md:p-0 md:opacity-100 md:shadow-none ${
            isMenuOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0 md:visible md:translate-y-0"
          }`}
          id={navigationId}
        >
          <ul className="flex flex-col gap-1 md:flex-row md:items-center md:gap-7">
            {navigationLinks.map(({ href, label }) => {
              const isActive = href === selectedRoute;

              return (
                <li key={href}>
                  <a
                    aria-current={isActive ? "page" : undefined}
                    className={`block rounded-md px-3 py-2 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 md:px-0 ${
                      isActive
                        ? "text-sky-800"
                        : "text-slate-600 hover:text-sky-700"
                    }`}
                    href={href}
                    onClick={() => handleNavigation(href)}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
            {cta && (
              <li className="pt-2 md:hidden">
                {cta}
              </li>
            )}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          {cta && <div className="hidden md:block">{cta}</div>}
          {navigationLinks.length > 0 && (
            <button
              aria-controls={navigationId}
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
              className="flex size-10 items-center justify-center rounded-lg text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 md:hidden"
              onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
              ref={menuButtonRef}
              type="button"
            >
              {isMenuOpen ? (
                <svg
                  aria-hidden="true"
                  className="size-5"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="m6 6 12 12M18 6 6 18"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.8"
                  />
                </svg>
              ) : (
                <svg
                  aria-hidden="true"
                  className="size-5"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M4 7h16M4 12h16M4 17h16"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeWidth="1.8"
                  />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
