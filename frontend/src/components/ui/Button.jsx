const variantClasses = {
  primary:
    "border border-transparent bg-sky-700 text-white hover:bg-sky-800 active:bg-sky-900 focus-visible:ring-sky-700",
  secondary:
    "border border-transparent bg-slate-100 text-slate-900 hover:bg-slate-200 active:bg-slate-300 focus-visible:ring-slate-500",
  outline:
    "border border-slate-300 bg-white text-slate-800 hover:border-slate-400 hover:bg-slate-50 active:bg-slate-100 focus-visible:ring-sky-700",
  ghost:
    "border border-transparent bg-transparent text-slate-700 hover:bg-slate-100 active:bg-slate-200 focus-visible:ring-slate-500",
  danger:
    "border border-transparent bg-rose-700 text-white hover:bg-rose-800 active:bg-rose-900 focus-visible:ring-rose-700",
};

const sizeClasses = {
  sm: "min-h-9 px-3 text-sm",
  md: "min-h-11 px-4 text-sm",
  lg: "min-h-12 px-5 text-base",
};

function Button({
  children,
  className = "",
  disabled = false,
  fullWidth = false,
  href,
  label,
  leadingIcon,
  loading = false,
  onClick,
  size = "md",
  trailingIcon,
  type = "button",
  variant = "primary",
  ...buttonProps
}) {
  const isDisabled = disabled || loading;
  const content = label ?? children;
  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold shadow-sm outline-none transition focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50",
    variantClasses[variant] || variantClasses.primary,
    sizeClasses[size] || sizeClasses.md,
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const buttonContent = (
    <>
      {loading ? (
        <span
          aria-hidden="true"
          className="size-4 animate-spin rounded-full border-2 border-current border-r-transparent"
        />
      ) : (
        leadingIcon && (
          <span aria-hidden="true" className="inline-flex">
            {leadingIcon}
          </span>
        )
      )}
      <span>{content}</span>
      {!loading && trailingIcon && (
        <span aria-hidden="true" className="inline-flex">
          {trailingIcon}
        </span>
      )}
    </>
  );

  if (href && !isDisabled) {
    return (
      <a
        {...buttonProps}
        aria-busy={loading || undefined}
        className={classes}
        href={href}
        onClick={onClick}
      >
        {buttonContent}
      </a>
    );
  }

  return (
    <button
      {...buttonProps}
      aria-busy={loading || undefined}
      className={classes}
      disabled={isDisabled}
      onClick={onClick}
      type={type}
    >
      {buttonContent}
    </button>
  );
}

export default Button;
