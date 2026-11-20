import LogoIcon from '../../assets/icons/logo.svg?react'
import heroImage from '../../assets/images/login-hero.jpg'

function LoginHero() {
  return (
    <section className="relative hidden overflow-hidden lg:flex">
      <img
        src={heroImage}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-hero-overlay/84" />

      <div className="relative z-10 flex w-full flex-col justify-between p-12 text-white">
       
        <header className="flex flex-col items-start gap-2">
           <div className="flex items-center gap-2">
             <LogoIcon className="h-8 w-8 text-secondary" aria-hidden="true" />
             <span className="text-3xl font-bold">درب</span>
          </div>
          <p className="text-xs text-white/80">منظومة إدارة السلامة المرورية</p>
      </header>

        <div className="flex w-full max-w-[469px] flex-col gap-4">
           <h2 className="flex w-[206px] flex-col gap-[7px] text-h3 font-bold text-white">
           <span>قرار أسرع.</span>
           <span>طرق أكثر أمانًا.</span>
           </h2>

          <p className="max-w-[469px] text-[18px] font-medium leading-6 text-gray-light">
             منصة موحدة لمراجعة البلاغات الواردة من المواطنين وكاميرات المرور الذكية، ودعم اتخاذ القرار بدقة وسرعة.
          </p>
      </div>

        <footer className="text-xs text-white/80">
          منظومة مخصصة للمستخدمين المصرح لهم فقط
        </footer>
      </div>
    </section>
  )
}

export default LoginHero