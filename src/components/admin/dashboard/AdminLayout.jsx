import React, { createContext, useContext, useMemo, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import {
  LayoutGrid,
  PlusCircle,
  Layers,
  Clock,
  Tag,
  DollarSign,
  Users,
  LayoutDashboard,
} from 'lucide-react';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';

const AdminLayoutContext = createContext(null);

export const useAdminLayout = () => {
  const ctx = useContext(AdminLayoutContext);
  if (!ctx) {
    return {
      setPageTitle: () => {},
      setCountryFilterProps: () => {},
    };
  }
  return ctx;
};

const ROUTE_TITLES = {
  '/admin': 'Plan Manager',
  '/admin/add-application': 'Add Application',
  '/admin/plan-type': 'Plan Types',
  '/admin/trial-days-settings': 'Trial Days Settings',
  '/admin/discounts': 'User Discounts',
  '/admin/currency-config': 'Currency Configuration',
  '/admin/management': 'Admin Management',
};

const DEFAULT_NAV_ITEMS = [
  { label: 'Plan Manager', icon: LayoutGrid, path: '/admin', section: 'Billing & Plans' },
  { label: 'Add Application', icon: PlusCircle, path: '/admin/add-application', section: 'Billing & Plans' },
  { label: 'Add Plan Type', icon: Layers, path: '/admin/plan-type', section: 'Billing & Plans' },
  { label: 'Trial Days Setting', icon: Clock, path: '/admin/trial-days-settings', section: 'Configuration' },
  { label: 'User Discounts', icon: Tag, path: '/admin/discounts', section: 'Configuration' },
  { label: 'Currency Config', icon: DollarSign, path: '/admin/currency-config', section: 'Configuration' },
  { label: 'Admin Management', icon: Users, path: '/admin/management', section: 'Administration' },
  // { label: 'User Dashboard', icon: LayoutDashboard, path: '/view-dashboard', section: 'Portals' },
];

export default function AdminLayout({ children }) {
  const location = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [customTitle, setCustomTitle] = useState(null);
  const [countryFilterProps, setCountryFilterProps] = useState(null);

  const resolvedTitle =
    customTitle || ROUTE_TITLES[location.pathname] || 'Admin Panel';

  const contextValue = useMemo(
    () => ({
      setPageTitle: setCustomTitle,
      setCountryFilterProps,
    }),
    []
  );

  return (
    <AdminLayoutContext.Provider value={contextValue}>
      <div className="min-h-screen bg-slate-50 text-slate-900">
        {/* Fixed Full Sidebar on Desktop + Slide-over Drawer on Mobile */}
        <AdminSidebar
          navItems={DEFAULT_NAV_ITEMS}
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
        />

        {/* Fixed Top Header (Mobile + Desktop) */}
        <AdminHeader
          title={resolvedTitle}
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
          countries={countryFilterProps?.countries || []}
          selectedCountryFilter={countryFilterProps?.selectedCountryFilter || ''}
          setSelectedCountryFilter={countryFilterProps?.setSelectedCountryFilter}
          showCountryFilter={Boolean(countryFilterProps?.setSelectedCountryFilter)}
        />

        {/* Scrollable Main Content Offset by Fixed Sidebar & Fixed Header */}
        <div className="lg:pl-64 pt-16 min-w-0">
          <main className="min-h-[calc(100vh-4rem)] min-w-0 overflow-x-hidden">
            <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
              {children || <Outlet />}
            </div>
          </main>
        </div>
      </div>
    </AdminLayoutContext.Provider>
  );
}