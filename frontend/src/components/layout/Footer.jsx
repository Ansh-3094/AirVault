const currentYear = new Date().getFullYear();

function Footer({
  abn,
  brandName,
  businessDescription,
  businessName,
  className = "",
  copyrightName,
  email,
  homeHref = "#overview",
  id = "business-details",
  location,
  logo,
  navigationLinks = [],
  phoneNumber,
}) {
  const telHref = phoneNumber?.replace(/[^\d+]/g, "");

  function renderLogo() {
    if (typeof logo === "string") {
      return <img alt={brandName} className="h-9 w-auto" src={logo} />;
    }

    return logo || (
      <span className="text-xl font-semibold tracking-tight text-white">
        {brandName}
      </span>
    );
  }

  return (
    <footer
      className={`bg-slate-950 text-slate-300 ${className}`}
      id={id}
    >
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr] lg:px-12">
        <section aria-label={`${brandName} company information`}>
          <a
            aria-label={`${brandName} home`}
            className="inline-flex rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
            href={homeHref}
          >
            {renderLogo()}
          </a>
          {businessDescription && (
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
              {businessDescription}
            </p>
          )}
        </section>

        {navigationLinks.length > 0 && (
          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-semibold text-white">Quick links</h2>
            <ul className="mt-4 space-y-3">
              {navigationLinks.map(({ href, label }) => (
                <li key={href}>
                  <a
                    className="rounded-sm text-sm text-slate-400 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
                    href={href}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <section aria-label="Business and contact details">
          <h2 className="text-sm font-semibold text-white">Business details</h2>
          <dl className="mt-4 space-y-3 text-sm leading-6">
            {businessName && (
              <div>
                <dt className="sr-only">Legal business name</dt>
                <dd className="text-slate-300">{businessName}</dd>
              </div>
            )}
            {location && (
              <div>
                <dt className="sr-only">Location</dt>
                <dd className="text-slate-400">{location}</dd>
              </div>
            )}
            {abn && (
              <div>
                <dt className="sr-only">Australian Business Number</dt>
                <dd className="text-slate-400">ABN {abn}</dd>
              </div>
            )}
            {phoneNumber && (
              <div>
                <dt className="sr-only">Phone</dt>
                <dd>
                  <a
                    className="rounded-sm text-slate-400 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
                    href={`tel:${telHref}`}
                  >
                    {phoneNumber}
                  </a>
                </dd>
              </div>
            )}
            {email && (
              <div>
                <dt className="sr-only">Email</dt>
                <dd>
                  <a
                    className="rounded-sm text-slate-400 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-400"
                    href={`mailto:${email}`}
                  >
                    {email}
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </section>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 pt-5 pb-20 text-xs text-slate-500 sm:px-8 sm:py-5 lg:px-12">
          © {currentYear} {copyrightName || businessName || brandName}
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
