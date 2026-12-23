import { useEffect, useId, useRef } from "react";

function Modal({
  ariaLabel = "Dialog",
  children,
  description,
  isOpen,
  onClose,
  title,
}) {
  const dialogRef = useRef(null);
  const titleId = useId();
  const descriptionId = useId();

  function closeDialog() {
    const dialog = dialogRef.current;

    if (dialog?.open) {
      dialog.close();
    }
    onClose();
  }

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!isOpen || !dialog) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    if (!dialog.open) {
      dialog.showModal();
    }
    // Restore the page's previous scroll state when this dialog closes.
    document.body.style.overflow = "hidden";

    return () => {
      if (dialog.open) {
        dialog.close();
      }
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <dialog
      aria-describedby={description ? descriptionId : undefined}
      aria-label={title ? undefined : ariaLabel}
      aria-labelledby={title ? titleId : undefined}
      aria-modal="true"
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl transition-[opacity,transform] duration-200 ease-out open:opacity-100 open:scale-100"
      onCancel={(event) => {
        event.preventDefault();
        closeDialog();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeDialog();
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          closeDialog();
        }
      }}
      ref={dialogRef}
    >
      <div className="flex items-start justify-between gap-6 border-b border-slate-100 px-5 py-4 sm:px-6">
        <div>
          {title && (
            <h2 className="text-lg font-semibold tracking-tight" id={titleId}>
              {title}
            </h2>
          )}
          {description && (
            <p className="mt-1 text-sm leading-6 text-slate-600" id={descriptionId}>
              {description}
            </p>
          )}
        </div>
        <button
          aria-label="Close dialog"
          className="flex size-9 shrink-0 items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-700"
          onClick={closeDialog}
          type="button"
        >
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
        </button>
      </div>
      <div className="px-5 py-5 sm:px-6 sm:py-6">{children}</div>
    </dialog>
  );
}

export default Modal;
