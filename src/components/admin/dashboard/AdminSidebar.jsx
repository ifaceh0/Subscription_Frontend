// import { motion } from 'framer-motion';
// import { X } from 'lucide-react';
// import { useNavigate } from 'react-router-dom';

// const AdminSidebar = ({
//   isOpen,
//   setIsOpen,
//   quickActions = [],
// }) => {
//   const navigate = useNavigate();

//   return (
//     <>
//       {/* Backdrop */}
//       {isOpen && (
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           exit={{ opacity: 0 }}
//           className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
//           onClick={() => setIsOpen(false)}
//         />
//       )}

//       {/* Sidebar panel */}
//       <motion.aside
//         initial={{ x: '-100%' }}
//         animate={{ x: isOpen ? 0 : '-100%' }}
//         transition={{ type: 'spring', damping: 25, stiffness: 300 }}
//         className="fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-200 shadow-2xl overflow-y-auto"
//       >
//         <div className="flex flex-col h-full">
//           <div className="p-6 border-b flex items-center justify-between">
//             <h2 className="text-xl font-semibold text-slate-900">Admin Tools</h2>
//             <button onClick={() => setIsOpen(false)}>
//               <X size={24} className="text-slate-500 hover:text-slate-700" />
//             </button>
//           </div>

//           <nav className="flex-1 p-4 space-y-1.5">
//             {quickActions.map((item, i) => (
//               <button
//                 key={i}
//                 onClick={() => {
//                   navigate(item.path);
//                   setIsOpen(false);
//                 }}
//                 className="w-full flex items-center gap-3 px-4 py-3.5 text-slate-700 hover:bg-slate-100 hover:text-slate-900 rounded-lg transition font-medium"
//               >
//                 <item.icon size={20} />
//                 {item.label}
//               </button>
//             ))}
//           </nav>

//           <div className="p-6 border-t text-sm text-slate-500">
//             Admin Dashboard
//           </div>
//         </div>
//       </motion.aside>
//     </>
//   );
// };

// export default AdminSidebar;







import React, { useMemo } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ShieldCheck } from 'lucide-react';

const AdminSidebar = ({
  navItems = [],
  isMobileOpen = false,
  setIsMobileOpen = () => {},
}) => {
  const location = useLocation();

  const groupedItems = useMemo(() => {
    const map = new Map();
    for (const item of navItems) {
      const section = item.section || 'Navigation';
      if (!map.has(section)) map.set(section, []);
      map.get(section).push(item);
    }
    return Array.from(map.entries());
  }, [navItems]);

  const renderNavContent = () => (
    <div className="flex flex-col h-full bg-slate-900 text-slate-200 select-none">
      {/* Brand Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800/90 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
            <ShieldCheck size={18} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white tracking-tight truncate">
              SubAdmin Studio
            </p>
            <p className="text-[11px] text-slate-400 truncate">
              Subscription Control
            </p>
          </div>
        </div>

        {/* Mobile close button */}
        <button
          type="button"
          onClick={() => setIsMobileOpen(false)}
          className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          aria-label="Close navigation menu"
        >
          <X size={18} />
        </button>
      </div>

      {/* Grouped Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {groupedItems.map(([section, items]) => (
          <div key={section}>
            <p className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {section}
            </p>
            <div className="space-y-1">
              {items.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMobileOpen(false)}
                    className={`group flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                      isActive
                        ? 'bg-indigo-600 text-white shadow-xs'
                        : 'text-slate-300 hover:bg-slate-800/80 hover:text-white'
                    }`}
                  >
                    {Icon && (
                      <Icon
                        size={18}
                        className={`shrink-0 transition-colors ${
                          isActive
                            ? 'text-white'
                            : 'text-slate-400 group-hover:text-slate-200'
                        }`}
                      />
                    )}
                    <span className="truncate">{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Sidebar Footer */}
      <div className="p-3 border-t border-slate-800/90 shrink-0">
        <div className="px-2 py-1.5 text-xs text-slate-400 flex items-center justify-between">
          <span>Admin Console</span>
          <span className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            Active
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Fixed Full-Width Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:fixed lg:inset-y-0 lg:left-0 lg:z-30 lg:w-64 lg:h-screen border-r border-slate-800">
        {renderNavContent()}
      </aside>

      {/* Mobile / Tablet Slide-over Drawer */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={() => setIsMobileOpen(false)}
              className="fixed inset-0 bg-slate-950/50 backdrop-blur-[1px] z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="fixed inset-y-0 left-0 w-72 max-w-[85vw] z-50 lg:hidden shadow-xl"
            >
              {renderNavContent()}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default AdminSidebar;