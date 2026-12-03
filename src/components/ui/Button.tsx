import type { ButtonHTMLAttributes } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement>

function Button({ className = '', children, type = 'button', ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={`flex h-11 w-full items-center justify-center gap-2.5 rounded-xl bg-primary px-6 py-2.5 text-button font-bold text-white transition-colors duration-200 hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:bg-primary ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button