import type { ButtonHTMLAttributes } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

function Button({ className = '', children, type = 'button', ...props }: ButtonProps) {
   return (
    <button
      className={`flex h-11 w-full items-center justify-center rounded-lg bg-primary px-6 py-2.5 font-bold text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button