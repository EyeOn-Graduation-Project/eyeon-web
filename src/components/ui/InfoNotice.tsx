import type { ReactNode } from 'react'
import ShieldIcon from '../../assets/icons/logo.svg?react'

type InfoNoticeProps = {
  children: ReactNode
}

function InfoNotice({ children }: InfoNoticeProps) {
  return (
    <div className="flex items-center gap-[10px] rounded-lg border-[0.8px] border-white bg-secondary-light px-3 py-6">
         <ShieldIcon className="h-6 w-6 shrink-0 text-secondary" aria-hidden="true" />
         <p className="text-[17px] leading-none text-gray">{children}</p>
    </div>
  )
}

export default InfoNotice