import { useState } from "react";
import { Outlet, NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "@context/AuthContext.jsx";
import { useLanguage } from "@context/LanguageContext.jsx";
import LanguageSwitcher from "@components/common/LanguageSwitcher.jsx";
import logoSrc from "@assets/images/really-logo.png";

export default function AdminLayout() {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const { t, isRTL, dir } = useLanguage();
  const navigate = useNavigate();

  const doLogout = async () => {
    try { await logout(); } catch (_) {}
    navigate("/auth");
  };

  const navSections = [
    {
      title: t("admin.secMain", "الرئيسية"),
      items: [
        { to: "/admin/dashboard", icon: "dashboard", label: t("admin.menuDashboard", "لوحة التحكم") },
      ],
    },
    {
      title: t("admin.secRealEstate", "العقارات والمشاريع"),
      items: [
        { to: "/admin/projects", icon: "apartment", label: t("admin.menuProjects", "المشاريع") },
        { to: "/admin/units", icon: "holiday_village", label: t("admin.menuUnits", "الوحدات") },
      ],
    },
    {
      title: t("admin.secSales", "المبيعات"),
      items: [
        { to: "/admin/reservations", icon: "bookmark", label: t("admin.menuReservations", "الحجوزات") },
        { to: "/admin/assignment-logs", icon: "assignment_ind", label: t("admin.menuLogs", "سجل التعيين") },
      ],
    },
    {
      title: t("admin.secManagement", "الإدارة والتحكم"),
      items: [
        { to: "/admin/users", icon: "group", label: t("admin.menuUsers", "المستخدمون") },
        { to: "/admin/employee-rotation", icon: "swap_vert", label: t("admin.menuRotation", "توزيع الموظفين") },
        { to: "/admin/about", icon: "groups", label: t("admin.menuAbout", "صفحة من نحن") },
        { to: "/admin/settings", icon: "tune", label: t("admin.menuSettings", "إعدادات الموقع") },
      ],
    },
  ];

  return (
    <div className="flex min-h-screen relative" style={{ background: "#f8f9fa" }} dir={dir}>
      {/* ── Mobile Admin Header (Mobile / Tablet only) ── */}
      <header
        className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-[#000e1f] border-b border-white/10 z-30 flex items-center justify-between px-4"
        dir={dir}
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(true)}
            className="w-10 h-10 rounded-xl bg-white/10 text-white flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
            aria-label="Open Sidebar Menu"
          >
            <span className="material-symbols-outlined text-[24px]">menu</span>
          </button>
          <div className="flex items-center gap-2">
            <img
              src={logoSrc}
              alt={t("brand.name", "مستقبل الفراعنة")}
              className="h-8 w-auto object-contain max-w-[110px]"
            />
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#c9952a]/20 text-[#f0d897] border border-[#c9952a]/30">
              {t("admin.portalTitle", "لوحة الإدارة")}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <LanguageSwitcher variant="compact" />
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-[12px] text-white shadow-sm"
            style={{ background: "linear-gradient(135deg, #c9952a 0%, #775a1a 100%)" }}
          >
            {user?.name?.[0]?.toUpperCase() || "A"}
          </div>
        </div>
      </header>

      {/* ── Mobile Sidebar Overlay Backdrop ── */}
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden animate-in fade-in duration-200"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      {/* ── Sidebar (Drawer on mobile, Fixed docked on desktop) ── */}
      <aside
        className={`fixed top-0 h-full w-64 flex flex-col z-50 select-none transition-transform duration-300 ease-in-out ${
          isRTL ? "right-0 border-l" : "left-0 border-r"
        } ${
          mobileSidebarOpen
            ? "translate-x-0 shadow-2xl"
            : isRTL
            ? "translate-x-full lg:translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
        style={{
          background: "#000e1f",
          borderColor: "rgba(255,255,255,0.08)",
        }}
      >
        {/* Brand */}
        <div
          className="flex items-center justify-between gap-3 px-5 py-4"
          style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={logoSrc}
              alt={t("brand.name", "مستقبل الفراعنة")}
              className="h-10 w-auto object-contain max-w-[130px]"
            />
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#c9952a]/20 text-[#f0d897] border border-[#c9952a]/30">
              {t("admin.portalTitle", "لوحة الإدارة")}
            </span>
          </div>

          {/* Close button for mobile drawer */}
          <button
            type="button"
            onClick={() => setMobileSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-xl text-white/50 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Close Sidebar"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Back to Home Button & Language Switcher */}
        <div className="px-3 pt-3 flex flex-col gap-2">
          <Link
            to="/"
            onClick={() => setMobileSidebarOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-2 px-3 rounded-xl text-xs font-bold transition-all text-[#000e1f] shadow-md hover:opacity-95"
            style={{ background: "linear-gradient(135deg, #f0d897 0%, #c9952a 100%)" }}
          >
            <span className={`material-symbols-outlined text-[17px] ${!isRTL ? "rotate-180" : ""}`}>
              arrow_forward
            </span>
            <span>{t("admin.backToSite", "العودة للموقع الرئيسي")}</span>
          </Link>
          <LanguageSwitcher variant="button" className="w-full justify-center hidden lg:flex" />
        </div>

        {/* Nav Sections */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 flex flex-col gap-5">
          {navSections.map((section) => (
            <div key={section.title}>
              <p
                className="text-[10px] font-bold uppercase tracking-widest px-3 mb-2"
                style={{ color: "rgba(255,255,255,0.3)" }}
              >
                {section.title}
              </p>
              <div className="flex flex-col gap-0.5">
                {section.items.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/admin/dashboard"}
                    onClick={() => setMobileSidebarOpen(false)}
                    className={({ isActive }) =>
                      "flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-semibold transition-all " +
                      (isActive
                        ? "text-[#c9952a]"
                        : "hover:bg-white/5 text-white/50 hover:text-white/80")
                    }
                    style={({ isActive }) =>
                      isActive ? { background: "rgba(201,149,42,0.15)" } : {}
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span className="material-symbols-outlined text-[18px]">{item.icon}</span>
                        <span className="flex-1">{item.label}</span>
                        {isActive && (
                          <span
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ background: "#c9952a" }}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* User footer */}
        <div
          className="px-3 py-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}
        >
          <div className="flex items-center gap-3 px-2 mb-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-[13px] text-white"
              style={{ background: "rgba(201,149,42,0.3)" }}
            >
              {user?.name?.[0]?.toUpperCase() || "A"}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[13px] font-bold text-white truncate">{user?.name || "Admin"}</p>
              <p className="text-[11px] truncate" style={{ color: "rgba(255,255,255,0.4)" }}>
                {t("roles.admin", "مسؤول النظام")}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={doLogout}
            className="w-full flex items-center justify-center gap-2 h-9 rounded-xl text-[13px] font-semibold transition-all hover:bg-red-500/20 cursor-pointer"
            style={{ color: "rgba(255,255,255,0.5)" }}
          >
            <span className="material-symbols-outlined text-[16px]">logout</span>
            {t("nav.logout", "تسجيل الخروج")}
          </button>
        </div>
      </aside>

      {/* ── Main Content (Full width on mobile with pt-16, offset with margin on desktop) ── */}
      <div className={`flex-1 min-w-0 pt-16 lg:pt-0 ${isRTL ? "lg:mr-64" : "lg:ml-64"}`}>
        <Outlet />
      </div>
    </div>
  );
}
