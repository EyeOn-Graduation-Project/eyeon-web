import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Sidebar from './Sidebar'
import { pageHeaders } from '../../config/navigation'

function MainLayout() {
  const { pathname } = useLocation()
  const header = pageHeaders[pathname] ?? { title: '', subtitle: '' }

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar title={header.title} subtitle={header.subtitle} />
        <main className="flex-1 px-[60px] pb-10 pt-[47px]">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default MainLayout