function PhoneIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-5 shrink-0"
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d="M7.2 3.75h2.1l1.2 4.2-1.6 1.6a15.4 15.4 0 0 0 5.55 5.55l1.6-1.6 4.2 1.2v2.1a2.1 2.1 0 0 1-2.35 2.1A16.9 16.9 0 0 1 5.1 5.8a2.1 2.1 0 0 1 2.1-2.05Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.6"
      />
    </svg>
  );
}

function StickyCallButton({
  brandName,
  className = "",
  onUnavailableClick,
  phoneNumber,
}) {
  const phoneHref = phoneNumber?.replace(/[^\d+]/g, "");
  const buttonClassName = `fixed bottom-4 right-4 z-40 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-sky-700 px-5 text-sm font-semibold text-white shadow-lg shadow-slate-950/20 transition hover:-translate-y-0.5 hover:bg-sky-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700 sm:bottom-6 sm:right-6 ${className}`;

  if (!phoneHref) {
    if (!onUnavailableClick) {
      return null;
    }

    return (
      <button
        aria-haspopup="dialog"
        className={buttonClassName}
        onClick={onUnavailableClick}
        type="button"
      >
        <PhoneIcon />
        Contact {brandName}
      </button>
    );
  }

  return (
    <a
      aria-label={`Call ${brandName} at ${phoneNumber}`}
      className={buttonClassName}
      href={`tel:${phoneHref}`}
    >
      <PhoneIcon />
      Call {brandName}
    </a>
  );
}

export default StickyCallButton;
