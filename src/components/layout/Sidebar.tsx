import { useNavigate } from "react-router-dom";
import Logo from "../../assets/icons/logo.svg?react";
import LogoutIcon from "../../assets/icons/logout.svg?react";
import { navItems } from "../../config/navigation";
import { useSidebarData } from "../../hooks/useSidebarData";
import NavItem from "./NavItem";
import { logout } from "../../services/authService";

type SidebarProps = {
  activeFrom?: string | null;
};

const getInitials = (name: string) =>
  name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);

function Sidebar({ activeFrom = null }: SidebarProps) {
  const navigate = useNavigate();
  const { user, incomingCount } = useSidebarData();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside className="sticky top-0 flex h-screen w-[283px] shrink-0 flex-col bg-primary p-8">
      <div className="flex items-center gap-2">
        <Logo className="size-8 shrink-0 text-secondary" />
        <div className="flex w-[154px] flex-col gap-1 text-right">
          <span className="text-h4 font-bold text-white">درب</span>
          <span className="text-caption font-medium text-gray-light">
            منظومة إدارة السلامة المرورية
          </span>
        </div>
      </div>

      <hr className="my-6 h-px border-0 bg-divider/50" />

      <p className="mb-3 text-caption font-medium text-gray-light">
        القائمة الرئيسية
      </p>
      <nav className="flex flex-col gap-6">
        {navItems.map(({ to, label, icon, showBadge }) => (
          <NavItem
            key={to}
            to={to}
            label={label}
            icon={icon}
            badge={showBadge ? incomingCount : undefined}
            forceActive={to === activeFrom}
          />
        ))}
      </nav>

      <div className="mt-auto flex flex-col gap-8">
        <hr className="h-px border-0 bg-divider/50" />

        <div className="flex items-center gap-3 rounded-fig-s bg-white/6 p-3">
          <div className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-page text-caption font-bold text-secondary">
            {getInitials(user.name)}
          </div>
          <div className="flex flex-1 flex-col gap-1 text-right">
            <span className="text-button font-bold text-white">
              {user.name}
            </span>
            <span className="text-xs font-medium text-gray-light">
              {user.role}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="flex h-9 w-full items-center gap-2.5 rounded-fig-s px-3 py-1.5 text-button font-bold text-gray-light transition-colors duration-200 hover:bg-white/6 hover:text-white"
        >
          <LogoutIcon className="size-6 shrink-0" />
          <span>تسجيل الخروج</span>
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
