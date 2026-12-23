import { Outlet, matchPath, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { pageHeaders, reportDetailsHeader } from "../../config/navigation";

const detailsPatterns = ["/incoming-reports/:id", "/reports-history/:id"];

function MainLayout() {
  const { pathname } = useLocation();
  const isDetails = detailsPatterns.some((pattern) =>
    matchPath(pattern, pathname),
  );

  const header = isDetails
    ? reportDetailsHeader
    : (pageHeaders[pathname] ?? { title: "", subtitle: "" });

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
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