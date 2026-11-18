import { useState } from 'react'
import type { ComponentProps } from 'react'
import LockIcon from '../../assets/icons/password.svg?react'
import EyeIcon from '../../assets/icons/eye.svg?react'
import EyeOffIcon from '../../assets/icons/eyeoff.svg?react'
import TextField from './TextField'

type PasswordFieldProps = Omit<
  ComponentProps<typeof TextField>,
  'type' | 'icon' | 'trailing'
>

function PasswordField(props: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)

  return (
    <TextField
      {...props}
      type={visible ? 'text' : 'password'}
      icon={<LockIcon className="h-6 w-6" aria-hidden="true" />}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
          aria-pressed={visible}
          className="cursor-pointer"
        >
          {visible ? (
            <EyeIcon className="h-6 w-6" aria-hidden="true" />
          ) : (
            <EyeOffIcon className="h-6 w-6" aria-hidden="true" />
          )}
        </button>
      }
    />
  )
}

export default PasswordField