import { useId } from "react";

function Input({
  autoComplete,
  className = "",
  defaultValue,
  disabled = false,
  error,
  fullWidth = true,
  helperText,
  id,
  label,
  leadingIcon,
  name,
  required = false,
  trailingIcon,
  type = "text",
  value,
  ...inputProps
}) {
  const generatedId = useId();
  const inputId = id || generatedId;
  const helperId = `${inputId}-help`;
  const errorId = `${inputId}-error`;
  const describedBy = [
    helperText ? helperId : undefined,
    error ? errorId : undefined,
  ]
    .filter(Boolean)
    .join(" ") || undefined;

  return (
    <div className={fullWidth ? "w-full" : "w-fit"}>
      {label && (
        <label
          className="mb-2 block text-sm font-medium text-slate-800"
          htmlFor={inputId}
        >
          {label}
          {required && (
            <span aria-hidden="true" className="ml-1 text-rose-600">
              *
            </span>
          )}
        </label>
      )}

      <div className="relative">
        {leadingIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-slate-400"
          >
            {leadingIcon}
          </span>
        )}
        <input
          {...inputProps}
          aria-describedby={describedBy}
          aria-invalid={Boolean(error)}
          autoComplete={autoComplete}
          className={`min-h-11 rounded-lg border border-slate-300 bg-white py-2.5 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 hover:border-slate-400 focus:border-sky-700 focus:ring-4 focus:ring-sky-700/10 aria-[invalid=true]:border-rose-600 aria-[invalid=true]:focus:ring-rose-600/10 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 ${
            fullWidth ? "w-full" : "w-64 max-w-full"
          } ${leadingIcon ? "pl-10" : "pl-3.5"} ${
            trailingIcon ? "pr-10" : "pr-3.5"
          } ${className}`}
          defaultValue={defaultValue}
          disabled={disabled}
          id={inputId}
          name={name}
          required={required}
          type={type}
          value={value}
        />
        {trailingIcon && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-400"
          >
            {trailingIcon}
          </span>
        )}
      </div>

      {helperText && (
        <p className="mt-2 text-sm text-slate-500" id={helperId}>
          {helperText}
        </p>
      )}
      {error && (
        <p className="mt-2 text-sm text-rose-700" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;
