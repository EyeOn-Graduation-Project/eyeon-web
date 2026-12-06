import { Outlet, matchPath, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { pageHeaders, reportDetailsHeader } from "../../config/navigation";

function MainLayout() {
  const { pathname, state } = useLocation();
  const isDetails = Boolean(matchPath("/reports/:id", pathname));

  const header = isDetails
    ? reportDetailsHeader
    : (pageHeaders[pathname] ?? { title: "", subtitle: "" });

 
  const activeFrom = isDetails
    ? ((state as { from?: string } | null)?.from ?? "/incoming-reports")
    : null;

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar activeFrom={activeFrom} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar title={header.title} subtitle={header.subtitle} />
        <main className="flex-1 overflow-y-auto px-[60px] pb-10 pt-[47px]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;