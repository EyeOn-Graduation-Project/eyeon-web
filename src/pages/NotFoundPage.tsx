import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] max-w-[1400px] flex-col items-center justify-center gap-4 text-center">
      <span className="text-[72px] font-bold leading-none text-secondary">404</span>
      <h1 className="text-h4 font-bold text-primary">الصفحة غير موجودة</h1>
      <p className="text-body-s font-medium text-gray">
        الرابط الذي فتحته غير صحيح أو تم نقل الصفحة.
      </p>
      <Link
        to="/overview"
        className="mt-2 flex h-12 items-center rounded-fig-s bg-secondary px-6 text-button font-bold text-white transition-opacity hover:opacity-90"
      >
        العودة إلى النظرة العامة
      </Link>
    </div>
  )
}

export default NotFoundPage