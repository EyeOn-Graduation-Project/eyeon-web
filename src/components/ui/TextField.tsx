import type { InputHTMLAttributes, ReactNode } from 'react'

type TextFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  icon?: ReactNode     
  trailing?: ReactNode  
  error?: string        
  invalid?: boolean     
  hint?: string
}

function TextField({
  label,
  icon,
  trailing,
  error,
  invalid = false,
  hint,
  id,
  className = '',
  ...props
}: TextFieldProps) {
  const hasError = Boolean(error) || invalid
  const message = error ?? hint
  const messageId = id ? `${id}-message` : undefined

  // حالة واحدة بس تتطبق: خطأ، أو الوضع العادي
  const ringClass = hasError
    ? 'ring-red-600'
    : 'ring-transparent focus-within:ring-primary'

  return (
    <div className="flex w-full flex-col gap-2">
      <label
        htmlFor={id}
        className={`text-sm font-bold ${hasError ? 'text-red-600' : 'text-primary'}`}
      >
        {label}
      </label>

      <div
        className={`flex h-11 items-center gap-[10px] rounded-lg bg-white px-3 shadow-sm ring-1 transition ${ringClass}`}
      >
        {icon && <span className="text-primary">{icon}</span>}

        <input
          id={id}
          aria-invalid={hasError ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          className={`h-full w-full bg-transparent text-sm text-primary outline-none placeholder:text-gray-light ${className}`}
          {...props}
        />

        {trailing && <span className="text-primary">{trailing}</span>}
      </div>

      {message && (
        <p
          id={messageId}
          className={`text-xs ${error ? 'text-red-600' : 'text-gray-500'}`}
        >
          {message}
        </p>
      )}
    </div>
  )
}

export default TextField