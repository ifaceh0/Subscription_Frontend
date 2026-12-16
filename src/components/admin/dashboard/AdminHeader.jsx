// import { Menu, X, Globe, ChevronDown } from 'lucide-react';
// import LogoutButton from '../signin/LogoutButton';

// const AdminHeader = ({
//   isSidebarOpen,
//   setIsSidebarOpen,
//   title = "Dashboard",
//   countries = [],
//   selectedCountryFilter = '',
//   setSelectedCountryFilter = () => {},
// }) => {
//   return (
//     <header className="bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-40">
//       <div className="max-w-full mx-auto px-4 sm:px-8">
//         <div className="flex items-center justify-between h-20">
          
//           {/* Left: Hamburger + Title */}
//           <div className="flex items-center gap-6">
//             <button
//               onClick={() => setIsSidebarOpen(!isSidebarOpen)}
//               className="p-2 rounded-xl text-gray-500 hover:bg-gray-50 hover:text-violet-600 transition-all duration-200 active:scale-95"
//               aria-label="Toggle sidebar"
//             >
//               {isSidebarOpen ? <X size={22} /> : <Menu size={28} />}
//             </button>
            
//             <div className="flex flex-col">
//               <h1 className="text-xl font-bold text-gray-900 leading-none">
//                 {title}
//               </h1>
//             </div>
//           </div>

//           {/* Right Section */}
//           <div className="flex items-center gap-2 sm:gap-4">
//             {/* Country Selector Container */}
//             <div className="relative flex items-center group">
//               <div className="absolute left-3 text-gray-400 group-focus-within:text-violet-500 transition-colors">
//                 <Globe size={15} />
//               </div>
              
//               <select
//                 value={selectedCountryFilter}
//                 onChange={(e) => setSelectedCountryFilter(e.target.value)}
//                 className="appearance-none pl-10 pr-10 py-2 text-[13px] font-medium bg-gray-50/50 border border-gray-200 rounded-sm 
//                            focus:bg-white focus:ring-2 focus:ring-violet-500/10 focus:border-violet-500 outline-none 
//                            text-gray-700 transition-all cursor-pointer"
//               >
//                 <option value="">Global</option>
//                 {countries.map((c) => (
//                   <option key={c.countryCode} value={c.countryCode}>
//                     {c.displayName || c.countryCode}
//                   </option>
//                 ))}
//               </select>
              
//               <div className="absolute right-3 pointer-events-none text-gray-400">
//                 <ChevronDown size={14} />
//               </div>
//             </div>

//             <div className="h-8 w-[1px] bg-gray-100 mx-2" />

//             {/* Logout Action */}
//             <div className="flex items-center">
//               <LogoutButton 
//                 className="!bg-transparent !text-gray-500 hover:!text-red-500 hover:!bg-red-50 !border-none !shadow-none !px-3" 
//                 size="sm" 
//               />
//             </div>
//           </div>

//         </div>
//       </div>
//     </header>
//   );
// };

// export default AdminHeader;








import React, { useState, useRef, useEffect } from 'react';
import { Menu, Globe, ChevronDown, UserCircle2, Shield } from 'lucide-react';
import LogoutButton from '../signin/LogoutButton';

const AdminHeader = ({
  title = 'Dashboard',
  isMobileOpen = false,
  setIsMobileOpen = () => {},
  countries = [],
  selectedCountryFilter = '',
  setSelectedCountryFilter,
  showCountryFilter = false,
}) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 lg:left-64 z-20 h-16 bg-white/95 backdrop-blur-xs border-b border-slate-200/90">
      <div className="h-full w-full max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4">
        {/* Left: Mobile Drawer Trigger + Page Title */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
          <button
            type="button"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 shrink-0 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 active:bg-slate-200/70 border border-slate-200 transition-colors cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            <Menu size={20} />
          </button>

          <h1 className="text-base sm:text-xl font-semibold text-slate-900 tracking-tight truncate">
            {title}
          </h1>
        </div>

        {/* Right: Country Filter (when active on page) + Admin Profile Dropdown */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {showCountryFilter && typeof setSelectedCountryFilter === 'function' && (
            <div className="relative flex items-center">
              <Globe
                size={15}
                className="text-slate-400 absolute left-2.5 sm:left-3 pointer-events-none"
              />
              <select
                value={selectedCountryFilter}
                onChange={(e) => setSelectedCountryFilter(e.target.value)}
                aria-label="Filter by country"
                className="appearance-none pl-8 sm:pl-9 pr-7 sm:pr-8 py-1.5 text-xs sm:text-sm font-medium bg-slate-50 hover:bg-slate-100/70 border border-slate-200 rounded-lg text-slate-700 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition-all cursor-pointer max-w-[128px] sm:max-w-[220px] truncate"
              >
                <option value="">All Countries (Global)</option>
                {countries.map((c) => (
                  <option key={c.countryCode} value={c.countryCode}>
                    {c.displayName || c.countryCode}
                    {c.currencyCode ? ` (${c.currencyCode})` : ''}
                  </option>
                ))}
              </select>
              <ChevronDown
                size={14}
                className="text-slate-400 absolute right-2 sm:right-2.5 pointer-events-none"
              />
            </div>
          )}

          {/* Profile Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium text-slate-700 hover:bg-slate-100 border border-transparent hover:border-slate-200 transition-colors cursor-pointer"
              aria-expanded={profileOpen}
              aria-haspopup="menu"
            >
              <UserCircle2 size={18} className="text-indigo-600 shrink-0" />
              <span className="hidden md:inline">Admin</span>
              <ChevronDown size={14} className="text-slate-400" />
            </button>

            {profileOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-52 rounded-xl bg-white border border-slate-200 shadow-lg py-1.5 z-40"
              >
                <div className="px-3.5 py-2 border-b border-slate-100">
                  <p className="text-xs font-semibold text-slate-900 flex items-center gap-1.5">
                    <Shield size={13} className="text-indigo-600" />
                    Administrator
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Authenticated Session
                  </p>
                </div>
                <div className="px-2 pt-1.5 pb-1">
                  <LogoutButton
                    className="w-full justify-start !bg-transparent !text-rose-600 hover:!bg-rose-50 !border-none !shadow-none !px-2.5 !py-1.5 text-xs font-medium rounded-lg"
                    size="sm"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;