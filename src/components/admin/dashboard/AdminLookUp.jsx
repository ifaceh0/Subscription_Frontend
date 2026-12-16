// import React, { useEffect, useState } from 'react';
// import {
//   LayoutDashboard, X, Loader2, Plus, Edit, Trash2, Users, RefreshCw, Check, Layers, Clock, Tag, DollarSign, Globe, Home
// } from 'lucide-react';
// import { toast, ToastContainer } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { useNavigate } from 'react-router-dom';
// import { motion, AnimatePresence } from 'framer-motion';
// import { apiFetch } from './api';

// import AdminHeader from './AdminHeader';
// import AdminSidebar from './AdminSidebar';

// function AdminPlanManager() {
//   const [applications, setApplications] = useState([]);
//   const [plans, setPlans] = useState([]);
//   const [planTypes, setPlanTypes] = useState([]);
//   const [countries, setCountries] = useState([]);
//   const [selectedCountryFilter, setSelectedCountryFilter] = useState('');
//   const [selectedApps, setSelectedApps] = useState([]);
//   const [form, setForm] = useState({
//     id: '',
//     applicationIds: [],
//     planTypeMappingId: '',
//     countryCode: '',
//     monthlyBasePrice: '',
//     discountPercent: '',
//     stripePriceId: '',
//   });

//   const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
//   const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);
//   const [isEditModalOpen, setIsEditModalOpen] = useState(false);
//   const [planToDelete, setPlanToDelete] = useState(null);
//   const [planToSync, setPlanToSync] = useState(null);
//   const [planToEdit, setPlanToEdit] = useState(null);
//   const [isLoading, setIsLoading] = useState(false);

//   // Sidebar / drawer control – always hamburger-triggered
//   const [isSidebarOpen, setIsSidebarOpen] = useState(false);

//   const navigate = useNavigate();
//   const API_BASE = import.meta.env.VITE_API_BASE_URL;

//   const quickActions = [
//     { label: 'Add Application',    icon: Plus,     path: '/admin/add-application'    },
//     { label: 'Add Plan Type',      icon: Layers, path: '/admin/plan-type'           },
//     { label: 'Trial Days Setting', icon: Clock, path: '/admin/trial-days-settings' },
//     { label: 'User Discounts',      icon: Tag, path: '/admin/discounts'           },
//     { label: 'Currency Config',    icon: DollarSign, path: '/admin/currency-config'     },
//     { label: 'Admin Management',    icon: Users, path: '/admin/management'     },
//     { label: 'User Dashboard',    icon: LayoutDashboard, path: '/view-dashboard'     },
//   ];

//   // ─── Data conversion & fetching logic remains mostly same ───
//   const convertDTOToPlan = (dto) => {
//     const planType = planTypes.find((pt) => pt.id === (dto.planTypeMappingId || (dto.plan && dto.plan.id)));
//     const applicationIds = Array.isArray(dto.applicationIds)
//       ? dto.applicationIds
//       : dto.applications
//       ? dto.applications.map((app) => app.id)
//       : [];
//     return {
//       id: dto.id || null,
//       plan: planType || { id: dto.planTypeMappingId || (dto.plan && dto.plan.id) || 0, planName: 'Unknown', interval: 'Unknown' },
//       applications: applicationIds.map((id) => applications.find((app) => app.id === id) || { id, name: 'Unknown' }),
//       planTypeMappingId: dto.planTypeMappingId || (dto.plan && dto.plan.id) || '',
//       countryCode: dto.countryCode || '',
//       monthlyBasePrice: dto.monthlyBasePrice || null,
//       discountPercent: dto.discountPercent || 0,
//       stripePriceId: dto.stripePriceId || '',
//       calculatedPrice: dto.calculatedPrice || 0,
//       discountedPrice: dto.discountedPrice || 0,
//       deleted: dto.deleted || false,
//       formattedPrice: dto.formattedPrice || null,
//       currencyCode: dto.currencyCode || null,
//       currencyConfig: dto.currencyConfig || null,
//     };
//   };

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) {
//       navigate("/login");
//     }
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     navigate("/login");
//   };

//   useEffect(() => {
//     fetchApplications();
//     fetchPlanTypes();
//     fetchCountries();
//   }, []);

//   useEffect(() => {
//     // setSelectedCountryFilter('');
//     if (selectedApps.length > 0) {
//       fetchPlans(selectedApps);
//     } else {
//       setPlans([]);
//     }
//   }, [selectedApps]);

//   const fetchCountries = async () => {
//     try {
//       const res = await apiFetch(`${API_BASE}/api/admin/getCountries`);
//       if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
//       const data = await res.json();
//       setCountries(data);
//     } catch (error) {
//       toast.error('Failed to fetch countries: ' + error.message);
//     }
//   };

//   const fetchApplications = async () => {
//     setIsLoading(true);
//     try {
//       const res = await apiFetch(`${API_BASE}/api/admin/applications`);
//       if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
//       const data = await res.json();
//       setApplications(data);
//     } catch (error) {
//       console.error('Fetch Applications Error:', error);
//       toast.error('Failed to fetch applications: ' + error.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const fetchPlanTypes = async () => {
//     setIsLoading(true);
//     try {
//       const res = await apiFetch(`${API_BASE}/api/admin/plan-types`);
//       if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
//       const data = await res.json();
//       setPlanTypes(data);
//     } catch (error) {
//       console.error('Fetch Plan Types Error:', error);
//       toast.error('Failed to fetch plan types: ' + error.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const fetchPlans = async (appNames) => {
//     setIsLoading(true);
//     try {
//       const query = appNames.map((name) => `appNames=${encodeURIComponent(name)}`).join('&');
//       const res = await apiFetch(`${API_BASE}/api/admin/plansByApp?${query}`);
//       if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
//       const data = await res.json();
//       const filteredPlans = data
//         .map(convertDTOToPlan)
//         .filter(
//           (plan) =>
//             !plan.deleted &&
//             plan.applications.length === appNames.length &&
//             plan.applications.every((app) => appNames.includes(app.name))
//         )
//         .sort((a, b) => {
//           const planTypeA = planTypes.find((pt) => pt.id === (a.plan?.id || a.planTypeMappingId));
//           const planTypeB = planTypes.find((pt) => pt.id === (b.plan?.id || b.planTypeMappingId));
//           const nameA = planTypeA?.planName || '';
//           const nameB = planTypeB?.planName || '';
//           const intervalA = planTypeA?.interval || '';
//           const intervalB = planTypeB?.interval || '';
//           return nameA.localeCompare(nameB) || intervalA.localeCompare(intervalB);
//         });
//       setPlans(filteredPlans);
//     } catch (error) {
//       console.error('Fetch Plans Error:', error);
//       toast.error('Failed to fetch plans: ' + error.message);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleStripeSync = async (planId) => {
//     setIsLoading(true);
//     try {
//       const res = await apiFetch(`${API_BASE}/api/admin/sync-stripe-price/${planId}`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//       });
//       const responseData = await res.json();
//       if (res.ok && responseData.status === 'success' && responseData.data) {
//         const updatedPlan = convertDTOToPlan(responseData.data);
//         toast.success('Stripe sync successful');
//         setPlans((prev) =>
//           prev
//             .map((p) => (p.id === updatedPlan.id ? updatedPlan : p))
//             .sort((a, b) => {
//               const ptA = planTypes.find((pt) => pt.id === (a.plan?.id || a.planTypeMappingId));
//               const ptB = planTypes.find((pt) => pt.id === (b.plan?.id || b.planTypeMappingId));
//               return (ptA?.planName || '').localeCompare(ptB?.planName || '') ||
//                      (ptA?.interval || '').localeCompare(ptB?.interval || '');
//             })
//         );
//       } else {
//         throw new Error(responseData.error || 'Failed to sync with Stripe');
//       }
//     } catch (error) {
//       toast.error(`Error syncing with Stripe: ${error.message}`);
//     } finally {
//       setIsLoading(false);
//       setIsSyncModalOpen(false);
//       setPlanToSync(null);
//       // new block
//       if (selectedApps.length > 0) {
//         fetchPlans(selectedApps);
//       }
//     }
//   };

//   const handleDeletePlan = async (planId) => {
//     setIsLoading(true);
//     try {
//       const res = await apiFetch(`${API_BASE}/api/admin/deletePlans/${planId}`, {
//         method: 'DELETE',
//       });
//       const responseData = await res.json();
//       if (res.ok) {
//         toast.success(responseData.message || 'Plan deleted successfully');
//         setPlans((prev) => prev.filter((p) => p.id !== planId));
//       } else {
//         throw new Error(responseData.error || 'Delete failed');
//       }
//     } catch (error) {
//       toast.error(`Error deleting plan: ${error.message}`);
//     } finally {
//       setIsLoading(false);
//       setIsDeleteModalOpen(false);
//       setPlanToDelete(null);
//       // new block
//       if (selectedApps.length > 0) {
//         fetchPlans(selectedApps);
//       }
//     }
//   };

//   const handleUpdatePlan = async () => {
//     if (!form.applicationIds.length || !form.planTypeMappingId) {
//       toast.error('Applications and plan type are required');
//       return;
//     }
//     if (selectedApps.length === 1 && isMonthlyPlan() && (!form.monthlyBasePrice || parseFloat(form.monthlyBasePrice) < 0)) {
//       toast.error('Valid monthly base price is required for single-app monthly plans');
//       return;
//     }
//     setIsLoading(true);
//     try {
//       const res = await apiFetch(`${API_BASE}/api/admin/updatePlans/${planToEdit.id}`, {
//         method: 'PUT',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           ...form,
//           countryCode: form.countryCode,
//           monthlyBasePrice: selectedApps.length === 1 && isMonthlyPlan() ? parseFloat(form.monthlyBasePrice) || null : null,
//           discountPercent: parseFloat(form.discountPercent) || 0,
//         }),
//       });
//       const responseData = await res.json();
//       if (res.ok && responseData.plan) {
//         toast.success(responseData.message || 'Plan updated successfully');
//         const updatedPlan = convertDTOToPlan(responseData.plan);
//         setPlans((prev) =>
//           prev
//             .map((p) => (p.id === planToEdit.id ? updatedPlan : p))
//             .sort((a, b) => {
//               const ptA = planTypes.find((pt) => pt.id === (a.plan?.id || a.planTypeMappingId));
//               const ptB = planTypes.find((pt) => pt.id === (b.plan?.id || b.planTypeMappingId));
//               return (ptA?.planName || '').localeCompare(ptB?.planName || '') ||
//                      (ptA?.interval || '').localeCompare(ptB?.interval || '');
//             })
//         );
//         closeModal();
//       } else {
//         throw new Error(responseData.error || 'Update failed');
//       }
//     } catch (error) {
//       toast.error(`Error updating plan: ${error.message}`);
//     } finally {
//       setIsLoading(false);
//       // new block
//       if (selectedApps.length > 0) {
//         fetchPlans(selectedApps);
//       }
//     }
//   };

//   const openDeleteModal = (planId) => {
//     setPlanToDelete(planId);
//     setIsDeleteModalOpen(true);
//   };

//   const openSyncModal = (planId) => {
//     setPlanToSync(planId);
//     setIsSyncModalOpen(true);
//   };

//   const openEditModal = (plan) => {
//     setPlanToEdit(plan);
//     setForm({
//       id: plan.id,
//       applicationIds: plan.applications.map((app) => app.id),
//       planTypeMappingId: plan.plan ? plan.plan.id : plan.planTypeMappingId || '',
//       countryCode: plan.countryCode || '',
//       monthlyBasePrice: plan.monthlyBasePrice || '',
//       discountPercent: plan.discountPercent !== undefined ? String(plan.discountPercent) : '0',
//       stripePriceId: plan.stripePriceId || '',
//     });
//     // setSelectedApps(plan.applications.map((app) => app.name));
//     setIsEditModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsDeleteModalOpen(false);
//     setIsSyncModalOpen(false);
//     setIsEditModalOpen(false);
//     setPlanToDelete(null);
//     setPlanToSync(null);
//     setPlanToEdit(null);
//     setForm({
//       id: '',
//       applicationIds: [],
//       planTypeMappingId: '',
//       countryCode: '',
//       monthlyBasePrice: '',
//       discountPercent: '',
//       stripePriceId: '',
//     });
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     if (name === 'monthlyBasePrice' && value !== '' && parseFloat(value) < 0) {
//       toast.error('Monthly base price cannot be negative');
//       return;
//     }
//     if (name === 'discountPercent' && value !== '' && (parseFloat(value) < 0 || parseFloat(value) > 100)) {
//       toast.error('Discount percentage must be between 0 and 100');
//       return;
//     }
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleAppChange = (appName) => {
//     const updatedApps = selectedApps.includes(appName)
//       ? selectedApps.filter((name) => name !== appName)
//       : [...selectedApps, appName];
//     setSelectedApps(updatedApps);
//     setForm((prev) => ({
//       ...prev,
//       applicationIds: updatedApps.map((name) => applications.find((app) => app.name === name)?.id).filter(Boolean),
//     }));
//   };

//   const isMonthlyPlan = () => {
//     if (!form.planTypeMappingId) return false;
//     const selectedPlan = planTypes.find((pt) => pt.id === Number(form.planTypeMappingId));
//     return selectedPlan && selectedPlan.interval.toLowerCase() === 'monthly';
//   };

//   const handleSubmit = async (e) => {
//     if (e) e.preventDefault();
//     if (!form.applicationIds.length || !form.planTypeMappingId) {
//       toast.error('Applications and plan type are required');
//       return;
//     }
//     if (selectedApps.length === 1 && isMonthlyPlan() && (!form.monthlyBasePrice || parseFloat(form.monthlyBasePrice) < 0)) {
//       toast.error('Valid monthly base price is required for single-app monthly plans');
//       return;
//     }
//     setIsLoading(true);
//     try {
//       const res = await apiFetch(`${API_BASE}/api/admin/create`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           ...form,
//           countryCode: form.countryCode,
//           monthlyBasePrice: selectedApps.length === 1 && isMonthlyPlan() ? parseFloat(form.monthlyBasePrice) || null : null,
//           discountPercent: parseFloat(form.discountPercent) || 0,
//         }),
//       });
//       const responseData = await res.json();
//       if (res.ok) {
//         if (responseData.message === 'Plan already exists') {
//           toast.error(
//             `Plan already exists for applications: ${responseData.data.applications
//               .map((app) => app.name)
//               .join(', ')} and plan type: ${formatPlanType(responseData.data.plan)}`
//           );
//           return;
//         }
//         const newPlan = convertDTOToPlan(responseData.data || responseData);
//         toast.success('Plan created successfully');
//         setPlans((prev) =>
//           [...prev, newPlan].sort((a, b) => {
//             const ptA = planTypes.find((pt) => pt.id === (a.plan?.id || a.planTypeMappingId));
//             const ptB = planTypes.find((pt) => pt.id === (b.plan?.id || b.planTypeMappingId));
//             return (ptA?.planName || '').localeCompare(ptB?.planName || '') ||
//                    (ptA?.interval || '').localeCompare(ptB?.interval || '');
//           })
//         );
//         closeModal();
//         if (selectedApps.length) fetchPlans(selectedApps);
//       } else {
//         throw new Error(responseData.error || 'Create failed');
//       }
//     } catch (error) {
//       toast.error(`Error creating plan: ${error.message}`);
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const formatPlanType = (planType) => {
//     return planType?.planName && planType?.interval
//       ? `${planType.planName} (${planType.interval})`
//       : planType?.planName || `Plan ${planType?.id || 'Unknown'}`;
//   };

//   const filteredPlans = selectedCountryFilter
//     ? plans.filter((plan) => plan.countryCode === selectedCountryFilter)
//     : plans;
  
//   const getCurrencySymbol = () => {
//     if (!form.countryCode) return '$';

//     const selectedCountry = countries.find(c => c.countryCode === form.countryCode);
    
//     if (selectedCountry?.currencySymbol) {
//       return selectedCountry.currencySymbol;
//     }

//     const symbolMap = {
//       'IN': '₹',
//       'US': '$',
//       'GB': '£',
//       'EU': '€',
//       'JP': '¥',
//       'CN': '¥',
//       'CA': 'C$',
//       'AU': 'A$',
//     };

//     return symbolMap[form.countryCode] || '$';
//   };

//   return (
//     <>
//       <ToastContainer position="bottom-right" theme="light" autoClose={3000} />

//       <div className="min-h-screen bg-slate-50">

//         <AdminHeader
//           isSidebarOpen={isSidebarOpen}
//           setIsSidebarOpen={setIsSidebarOpen}
//           title="Plan Manager"
//           countries={countries}
//           selectedCountryFilter={selectedCountryFilter}
//           setSelectedCountryFilter={setSelectedCountryFilter}
//         />

//         {/* Reusable Sidebar */}
//         <AdminSidebar
//           isOpen={isSidebarOpen}
//           setIsOpen={setIsSidebarOpen}
//           quickActions={quickActions}
//         />

//         {/* ─── MAIN CONTENT ────────────────────────────────────────── */}
//         <main className="flex-1 min-h-screen">
//           <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">

//             {/* Application Selector */}
//             <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6 mb-6">
//               <h2 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-4">Select Applications</h2>

//               <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
//                 {applications
//                   .sort((a, b) => a.name.localeCompare(b.name))
//                   .map((app) => (
//                     <label
//                       key={app.id}
//                       className={`flex items-center gap-3 p-3.5 rounded-lg border cursor-pointer transition-all text-sm sm:text-base
//                         ${selectedApps.includes(app.name)
//                           ? 'border-slate-500 bg-slate-50 shadow-sm'
//                           : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'}`}
//                     >
//                       <input
//                         type="checkbox"
//                         checked={selectedApps.includes(app.name)}
//                         onChange={() => handleAppChange(app.name)}
//                         className="w-5 h-5 text-slate-600 rounded focus:ring-slate-500"
//                       />
//                       <span className="font-medium text-slate-800">{app.name}</span>
//                     </label>
//                   ))}
//               </div>

//               {selectedApps.length > 0 && (
//                 <div className="mt-5">
//                   <p className="text-sm font-medium text-slate-700 mb-2">Selected:</p>
//                   <div className="flex flex-wrap gap-2">
//                     {selectedApps.map((name) => (
//                       <div
//                         key={name}
//                         className="flex items-center gap-2 px-3.5 py-1.5 bg-slate-100 text-slate-800 rounded-full text-sm font-medium"
//                       >
//                         {name}
//                         <button
//                           onClick={() => handleAppChange(name)}
//                           className="p-1 hover:bg-slate-200 rounded-full"
//                         >
//                           <X size={14} />
//                         </button>
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </section>

//             {/* Country Filter */}
//             {/* <section className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 sm:p-6 mb-6">
//               <h3 className="text-lg font-semibold text-slate-900 mb-3">Filter by Country</h3>
//               <select
//                 value={selectedCountryFilter}
//                 onChange={(e) => setSelectedCountryFilter(e.target.value)}
//                 className="w-full max-w-xs sm:max-w-md px-4 py-3 border border-slate-300 rounded-lg focus:ring-1 focus:ring-slate-500 focus:border-slate-500 outline-none"
//               >
//                 <option value="">All Countries</option>
//                 {countries.map((c) => (
//                   <option key={c.countryCode} value={c.countryCode}>
//                     {c.displayName || c.countryCode} ({c.currencySymbol} {c.currencyCode})
//                   </option>
//                 ))}
//               </select>
//             </section> */}

//             {/* Plans Section */}
//             <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
//               <div className="px-5 sm:px-6 py-5 border-b border-slate-200 bg-slate-50/70">
//                 <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
//                   <div>
//                     <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900">
//                       Pricing Plans ({filteredPlans.length})
//                     </h2>
//                     <p className="text-slate-600 mt-1 text-sm">
//                       Select applications above to view or create plans
//                     </p>
//                   </div>

//                   {selectedApps.length > 0 && (
//                     <button
//                       onClick={() => {
//                         setForm({
//                           id: '',
//                           applicationIds: selectedApps.map((n) => applications.find((a) => a.name === n)?.id).filter(Boolean),
//                           planTypeMappingId: '',
//                           countryCode: '',
//                           monthlyBasePrice: '',
//                           discountPercent: '0',
//                           stripePriceId: '',
//                         });
//                         setPlanToEdit(null);
//                         setIsEditModalOpen(true);
//                       }}
//                       className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 text-white text-sm font-medium rounded-lg hover:bg-slate-900 transition shadow-sm whitespace-nowrap"
//                     >
//                       <Plus className="w-4 h-4" />
//                       New Plan
//                     </button>
//                   )}
//                 </div>
//               </div>

//               <div className="p-5 sm:p-6 lg:p-8">
//                 {/* loading / empty / no plans states remain similar, just calmer colors */}
//                 {isLoading ? (
//                   <div className="text-center py-20">
//                     <Loader2 className="w-10 h-10 text-slate-600 mx-auto animate-spin mb-4" />
//                     <p className="text-slate-600 text-lg">Loading plans...</p>
//                   </div>
//                 ) : selectedApps.length === 0 ? (
//                   <div className="text-center py-16 sm:py-20 text-slate-500">
//                     <div className="bg-slate-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
//                       <Plus className="w-8 h-8 text-slate-400" />
//                     </div>
//                     <p className="text-lg sm:text-xl">Select applications above to view or create plans</p>
//                   </div>
//                 ) : filteredPlans.length === 0 ? (
//                   <div className="text-center py-16 sm:py-20 text-slate-500">
//                     <p className="text-lg sm:text-xl">
//                       No plans found for selected applications{selectedCountryFilter ? ` in ${selectedCountryFilter}` : ''}
//                     </p>
//                     {selectedApps.length > 0 && (
//                       <button
//                         onClick={() => setIsEditModalOpen(true)}
//                         className="mt-4 text-slate-700 hover:text-slate-900 font-medium"
//                       >
//                         Create a new plan →
//                       </button>
//                     )}
//                   </div>
//                 ) : (
//                   <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
//                     <AnimatePresence>
//                       {filteredPlans.map((plan) => (
//                         <motion.div
//                           key={plan.id}
//                           layout
//                           initial={{ opacity: 0, y: 8 }}
//                           animate={{ opacity: 1, y: 0 }}
//                           exit={{ opacity: 0, y: -8 }}
//                           className="bg-white border border-slate-200 rounded-lg p-5 hover:border-slate-300 hover:shadow transition-all group"
//                         >
//                           <div className="flex justify-between items-start mb-4">
//                             <div>
//                               <h3 className="text-lg font-semibold text-slate-900">
//                                 {formatPlanType(plan.plan)}
//                               </h3>
//                               <p className="text-sm text-slate-600 mt-1">
//                                 {plan.applications.map((a) => a.name).join(' + ')}
//                               </p>
//                               <p className="text-xs text-slate-500 mt-1">
//                                 {countries.find((c) => c.countryCode === plan.countryCode)?.displayName || plan.countryCode || 'Global'}
//                               </p>
//                             </div>
//                             <div className="flex gap-2">
//                               <button
//                                 onClick={() => openEditModal(plan)}
//                                 className="p-2 rounded hover:bg-slate-100 transition"
//                               >
//                                 <Edit className="w-5 h-5 text-slate-600" />
//                               </button>
//                               <button
//                                 onClick={() => openDeleteModal(plan.id)}
//                                 className="p-2 rounded hover:bg-rose-50 transition"
//                               >
//                                 <Trash2 className="w-5 h-5 text-rose-600" />
//                               </button>
//                             </div>
//                           </div>

//                           <div className="space-y-2 text-sm">
//                             <div className="flex justify-between">
//                               <span className="text-slate-600">Base Price</span>
//                               <span className="font-medium">
//                                 {/* {plan.monthlyBasePrice !== null ? `$${plan.monthlyBasePrice.toFixed(2)}` : '—'} */}
//                                 {plan.monthlyBasePrice !== null && plan.currencyConfig?.currencySymbol
//                                   ? `${plan.currencyConfig.currencySymbol}${plan.monthlyBasePrice.toFixed(2)}`
//                                   : plan.formattedPrice || '—'}
//                               </span>
//                             </div>
//                             <div className="flex justify-between">
//                               <span className="text-slate-600">Discount</span>
//                               <span className="font-medium text-rose-600">{plan.discountPercent}%</span>
//                             </div>
//                             <div className="flex justify-between pt-2 border-t font-medium">
//                               <span>Final Price</span>
//                               {/* <span className="text-emerald-700">${plan.discountedPrice.toFixed(2)}</span> */}
//                               <span className="text-emerald-700">
//                                 {plan.formattedPrice || '—'}
//                               </span>
//                             </div>
//                             {plan.currencyCode && (
//                               <div className="text-xs text-slate-500 mt-1">
//                                 Currency: {plan.currencyCode} ({plan.currencyConfig?.currencySymbol || '?'})
//                               </div>
//                             )}
//                           </div>

//                           <div className="mt-5 pt-4 border-t text-sm flex items-center justify-between">
//                             {plan.stripePriceId ? (
//                               <div className="flex items-center gap-2 text-emerald-600">
//                                 <Check className="w-4 h-4" />
//                                 <span>Synced</span>
//                               </div>
//                             ) : (
//                               <button
//                                 onClick={() => openSyncModal(plan.id)}
//                                 className="text-amber-600 hover:text-amber-800 font-medium flex items-center gap-1.5"
//                               >
//                                 <RefreshCw className="w-4 h-4" />
//                                 Sync to Stripe
//                               </button>
//                             )}
//                           </div>
//                         </motion.div>
//                       ))}
//                     </AnimatePresence>
//                   </div>
//                 )}
//               </div>
//             </section>
//           </div>
//         </main>
//       </div>

//         {/* ─── Modals (slightly better mobile handling) ────────────── */}
//         <AnimatePresence>
//           {/* Delete Confirmation Modal */}
//           {isDeleteModalOpen && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
//               onClick={closeModal}
//             >
//               <motion.div
//                 initial={{ scale: 0.95, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 exit={{ scale: 0.95, opacity: 0 }}
//                 className="bg-white rounded-xl shadow-2xl w-full max-w-md border border-slate-200 overflow-hidden"
//                 onClick={(e) => e.stopPropagation()}
//               >
//                 <div className="px-6 py-5 border-b border-slate-200">
//                   <h3 className="text-xl font-semibold text-slate-900">Delete Plan?</h3>
//                 </div>

//                 <div className="p-6">
//                   <p className="text-slate-600">
//                     This action cannot be undone. The plan will be permanently removed.
//                   </p>
//                 </div>

//                 <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
//                   <button
//                     onClick={closeModal}
//                     className="px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition disabled:opacity-50"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     onClick={() => handleDeletePlan(planToDelete)}
//                     disabled={isLoading}
//                     className={`px-6 py-2 text-sm font-medium text-white rounded-lg transition flex items-center gap-2 shadow-sm
//                                 ${isLoading ? 'bg-slate-400 cursor-not-allowed' : 'bg-rose-600 hover:bg-rose-700'}`}
//                   >
//                     {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
//                     Delete
//                   </button>
//                 </div>
//               </motion.div>
//             </motion.div>
//           )}

//           {/* Sync with Stripe Modal */}
//           {isSyncModalOpen && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
//               onClick={closeModal}
//             >
//               <motion.div
//                 initial={{ scale: 0.95, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 exit={{ scale: 0.95, opacity: 0 }}
//                 className="bg-white rounded-xl shadow-2xl w-full max-w-md border border-slate-200 overflow-hidden"
//                 onClick={(e) => e.stopPropagation()}
//               >
//                 <div className="px-6 py-5 border-b border-slate-200">
//                   <h3 className="text-xl font-semibold text-slate-900">Sync with Stripe?</h3>
//                 </div>

//                 <div className="p-6">
//                   <p className="text-slate-600">
//                     This will create or update the corresponding price object in Stripe.
//                   </p>
//                 </div>

//                 <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
//                   <button
//                     onClick={closeModal}
//                     className="px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition disabled:opacity-50"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     onClick={() => handleStripeSync(planToSync)}
//                     disabled={isLoading}
//                     className={`px-6 py-2 text-sm font-medium text-white rounded-lg transition flex items-center gap-2 shadow-sm
//                                 ${isLoading ? 'bg-slate-400 cursor-not-allowed' : 'bg-emerald-600 hover:bg-emerald-700'}`}
//                   >
//                     {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
//                     Sync Now
//                   </button>
//                 </div>
//               </motion.div>
//             </motion.div>
//           )}

//           {/* Create / Edit Plan Modal */}
//           {isEditModalOpen && (
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
//               onClick={closeModal}
//             >
//               <motion.div
//                 initial={{ scale: 0.95, opacity: 0 }}
//                 animate={{ scale: 1, opacity: 1 }}
//                 exit={{ scale: 0.95, opacity: 0 }}
//                 className="bg-white rounded-xl shadow-2xl w-full max-w-xl border border-slate-200 overflow-hidden"
//                 onClick={(e) => e.stopPropagation()}
//               >
//                 <div className="px-6 py-5 border-b border-slate-200 bg-slate-50/70">
//                   <div className="flex items-center justify-between">
//                     <h3 className="text-xl font-semibold text-slate-900">
//                       {planToEdit ? `Edit Plan #${planToEdit.id}` : 'Create New Plan'}
//                     </h3>
//                     <button
//                       onClick={closeModal}
//                       className="p-1.5 hover:bg-slate-100 rounded-full transition text-slate-500 hover:text-slate-700"
//                     >
//                       <X className="w-5 h-5" />
//                     </button>
//                   </div>
//                 </div>

//                 <div className="p-6 space-y-2">
//                   {/* Selected Applications summary */}
//                   <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
//                     <p className="text-sm font-medium text-slate-700">
//                       Applications:{' '}
//                       <span className="font-semibold text-slate-900">
//                         {selectedApps.join(' + ') || 'None selected'}
//                       </span>
//                     </p>
//                   </div>

//                   {/* Plan Type */}
//                   <div>
//                     <label className="block text-sm font-medium text-slate-700 mb-2">
//                       Plan Type <span className="text-rose-600">*</span>
//                     </label>
//                     <select
//                       name="planTypeMappingId"
//                       value={form.planTypeMappingId}
//                       onChange={handleChange}
//                       required
//                       className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:border-slate-500 focus:ring-1 focus:ring-slate-500 outline-none transition"
//                     >
//                       <option value="">Select plan type</option>
//                       {planTypes.map((pt) => (
//                         <option key={pt.id} value={pt.id}>
//                           {formatPlanType(pt)}
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   {/* Country */}
//                   <div>
//                     <label className="block text-sm font-medium text-slate-700 mb-2">
//                       Country <span className="text-rose-600">*</span>
//                     </label>
//                     <select
//                       name="countryCode"
//                       value={form.countryCode || ''}
//                       onChange={handleChange}
//                       required
//                       className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:border-slate-500 focus:ring-1 focus:ring-slate-500 outline-none transition"
//                     >
//                       <option value="">Select Country</option>
//                       {countries.map((c) => (
//                         <option key={c.countryCode} value={c.countryCode}>
//                           {c.displayName || c.countryCode} ({c.currencySymbol} {c.currencyCode})
//                         </option>
//                       ))}
//                     </select>
//                   </div>

//                   {/* Monthly Base Price – only for single-app monthly plans */}
//                   {selectedApps.length === 1 && isMonthlyPlan() && (
//                     <div>
//                       <label className="block text-sm font-medium text-slate-700 mb-2">
//                         Monthly Base Price
//                       </label>
//                       <div className="relative">
//                         <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500">
//                           {getCurrencySymbol()}
//                         </div>
//                         <input
//                           type="number"
//                           name="monthlyBasePrice"
//                           value={form.monthlyBasePrice}
//                           onChange={handleChange}
//                           step="0.01"
//                           min="0"
//                           required
//                           className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:border-slate-500 focus:ring-1 focus:ring-slate-500 outline-none transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
//                         />
//                       </div>
//                     </div>
//                   )}

//                   {/* Discount Percent */}
//                   <div>
//                     <label className="block text-sm font-medium text-slate-700 mb-2">
//                       Discount (%)
//                     </label>
//                     <input
//                       type="number"
//                       name="discountPercent"
//                       value={form.discountPercent}
//                       onChange={handleChange}
//                       min="0"
//                       max="100"
//                       className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:border-slate-500 focus:ring-1 focus:ring-slate-500 outline-none transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
//                     />
//                   </div>

//                   {/* Stripe Price ID */}
//                   <div>
//                     <label className="block text-sm font-medium text-slate-700 mb-2">
//                       Stripe Price ID (optional)
//                     </label>
//                     <input
//                       type="text"
//                       name="stripePriceId"
//                       value={form.stripePriceId || ''}
//                       onChange={handleChange}
//                       placeholder="price_xxxxxxxxxxxxxxxx"
//                       className="w-full px-4 py-2.5 border border-slate-300 rounded-lg font-mono text-sm focus:border-slate-500 focus:ring-1 focus:ring-slate-500 outline-none transition bg-slate-50"
//                     />
//                     <p className="mt-1.5 text-xs text-slate-500">
//                       Will be auto-filled after first successful sync
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
//                   <button
//                     onClick={closeModal}
//                     className="px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition disabled:opacity-50"
//                   >
//                     Cancel
//                   </button>
//                   <button
//                     onClick={() => (planToEdit ? handleUpdatePlan() : handleSubmit())}
//                     disabled={isLoading}
//                     className={`px-6 py-2 text-sm font-medium text-white rounded-lg transition flex items-center gap-2 shadow-sm
//                                 ${isLoading ? 'bg-slate-400 cursor-not-allowed' : 'bg-slate-800 hover:bg-slate-900'}`}
//                   >
//                     {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
//                     {planToEdit ? 'Update Plan' : 'Create Plan'}
//                   </button>
//                 </div>
//               </motion.div>
//             </motion.div>
//           )}
//         </AnimatePresence>
//     </>
//   );
// }

// export default AdminPlanManager;















import React, { useEffect, useState } from 'react';
import {
  X,
  Loader2,
  Plus,
  Edit,
  Trash2,
  RefreshCw,
  Check,
  Layers,
  AppWindow,
  CreditCard,
  CheckCircle2,
  Globe,
} from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { apiFetch } from './api';
import { useAdminLayout } from './AdminLayout';

function AdminPlanManager() {
  const [applications, setApplications] = useState([]);
  const [plans, setPlans] = useState([]);
  const [planTypes, setPlanTypes] = useState([]);
  const [countries, setCountries] = useState([]);
  const [selectedCountryFilter, setSelectedCountryFilter] = useState('');
  const [selectedApps, setSelectedApps] = useState([]);
  const [form, setForm] = useState({
    id: '',
    applicationIds: [],
    planTypeMappingId: '',
    countryCode: '',
    monthlyBasePrice: '',
    discountPercent: '',
    stripePriceId: '',
  });

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [planToDelete, setPlanToDelete] = useState(null);
  const [planToSync, setPlanToSync] = useState(null);
  const [planToEdit, setPlanToEdit] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();
  const API_BASE = import.meta.env.VITE_API_BASE_URL;
  const { setPageTitle } = useAdminLayout();

  useEffect(() => {
    setPageTitle('Plan Manager');
    return () => setPageTitle(null);
  }, [setPageTitle]);

  const convertDTOToPlan = (dto) => {
    const planType = planTypes.find(
      (pt) => pt.id === (dto.planTypeMappingId || (dto.plan && dto.plan.id))
    );
    const applicationIds = Array.isArray(dto.applicationIds)
      ? dto.applicationIds
      : dto.applications
      ? dto.applications.map((app) => app.id)
      : [];
    return {
      id: dto.id || null,
      plan: planType || {
        id: dto.planTypeMappingId || (dto.plan && dto.plan.id) || 0,
        planName: 'Unknown',
        interval: 'Unknown',
      },
      applications: applicationIds.map(
        (id) => applications.find((app) => app.id === id) || { id, name: 'Unknown' }
      ),
      planTypeMappingId: dto.planTypeMappingId || (dto.plan && dto.plan.id) || '',
      countryCode: dto.countryCode || '',
      monthlyBasePrice: dto.monthlyBasePrice || null,
      discountPercent: dto.discountPercent || 0,
      stripePriceId: dto.stripePriceId || '',
      calculatedPrice: dto.calculatedPrice || 0,
      discountedPrice: dto.discountedPrice || 0,
      deleted: dto.deleted || false,
      formattedPrice: dto.formattedPrice || null,
      currencyCode: dto.currencyCode || null,
      currencyConfig: dto.currencyConfig || null,
    };
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login-admin');
    }
  }, [navigate]);

  useEffect(() => {
    fetchApplications();
    fetchPlanTypes();
    fetchCountries();
  }, []);

  useEffect(() => {
    if (selectedApps.length > 0) {
      fetchPlans(selectedApps);
    } else {
      setPlans([]);
    }
  }, [selectedApps]);

  const fetchCountries = async () => {
    try {
      const res = await apiFetch(`${API_BASE}/api/admin/getCountries`);
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      const data = await res.json();
      setCountries(Array.isArray(data) ? data : data?.data || []);
    } catch (error) {
      toast.error('Failed to fetch countries: ' + error.message);
    }
  };

  const fetchApplications = async () => {
    setIsLoading(true);
    try {
      const res = await apiFetch(`${API_BASE}/api/admin/applications`);
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      const data = await res.json();
      setApplications(Array.isArray(data) ? data : data?.data || []);
    } catch (error) {
      console.error('Fetch Applications Error:', error);
      toast.error('Failed to fetch applications: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchPlanTypes = async () => {
    setIsLoading(true);
    try {
      const res = await apiFetch(`${API_BASE}/api/admin/plan-types`);
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      const data = await res.json();
      setPlanTypes(Array.isArray(data) ? data : data?.data || []);
    } catch (error) {
      console.error('Fetch Plan Types Error:', error);
      toast.error('Failed to fetch plan types: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchPlans = async (appNames) => {
    setIsLoading(true);
    try {
      const query = appNames
        .map((name) => `appNames=${encodeURIComponent(name)}`)
        .join('&');
      const res = await apiFetch(`${API_BASE}/api/admin/plansByApp?${query}`);
      if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);
      const data = await res.json();
      const list = Array.isArray(data) ? data : data?.data || [];
      const filteredPlans = list
        .map(convertDTOToPlan)
        .filter(
          (plan) =>
            !plan.deleted &&
            plan.applications.length === appNames.length &&
            plan.applications.every((app) => appNames.includes(app.name))
        )
        .sort((a, b) => {
          const planTypeA = planTypes.find(
            (pt) => pt.id === (a.plan?.id || a.planTypeMappingId)
          );
          const planTypeB = planTypes.find(
            (pt) => pt.id === (b.plan?.id || b.planTypeMappingId)
          );
          const nameA = planTypeA?.planName || '';
          const nameB = planTypeB?.planName || '';
          const intervalA = planTypeA?.interval || '';
          const intervalB = planTypeB?.interval || '';
          return nameA.localeCompare(nameB) || intervalA.localeCompare(intervalB);
        });
      setPlans(filteredPlans);
    } catch (error) {
      console.error('Fetch Plans Error:', error);
      toast.error('Failed to fetch plans: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStripeSync = async (planId) => {
    setIsLoading(true);
    try {
      const res = await apiFetch(`${API_BASE}/api/admin/sync-stripe-price/${planId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });
      const responseData = await res.json();
      if (res.ok && responseData.status === 'success' && responseData.data) {
        const updatedPlan = convertDTOToPlan(responseData.data);
        toast.success('Stripe sync successful');
        setPlans((prev) =>
          prev
            .map((p) => (p.id === updatedPlan.id ? updatedPlan : p))
            .sort((a, b) => {
              const ptA = planTypes.find(
                (pt) => pt.id === (a.plan?.id || a.planTypeMappingId)
              );
              const ptB = planTypes.find(
                (pt) => pt.id === (b.plan?.id || b.planTypeMappingId)
              );
              return (
                (ptA?.planName || '').localeCompare(ptB?.planName || '') ||
                (ptA?.interval || '').localeCompare(ptB?.interval || '')
              );
            })
        );
      } else {
        throw new Error(responseData.error || 'Failed to sync with Stripe');
      }
    } catch (error) {
      toast.error(`Error syncing with Stripe: ${error.message}`);
    } finally {
      setIsLoading(false);
      setIsSyncModalOpen(false);
      setPlanToSync(null);
      if (selectedApps.length > 0) {
        fetchPlans(selectedApps);
      }
    }
  };

  const handleDeletePlan = async (planId) => {
    setIsLoading(true);
    try {
      const res = await apiFetch(`${API_BASE}/api/admin/deletePlans/${planId}`, {
        method: 'DELETE',
      });
      const responseData = await res.json();
      if (res.ok) {
        toast.success(responseData.message || 'Plan deleted successfully');
        setPlans((prev) => prev.filter((p) => p.id !== planId));
      } else {
        throw new Error(responseData.error || 'Delete failed');
      }
    } catch (error) {
      toast.error(`Error deleting plan: ${error.message}`);
    } finally {
      setIsLoading(false);
      setIsDeleteModalOpen(false);
      setPlanToDelete(null);
      if (selectedApps.length > 0) {
        fetchPlans(selectedApps);
      }
    }
  };

  const handleUpdatePlan = async () => {
    if (!form.applicationIds.length || !form.planTypeMappingId) {
      toast.error('Applications and plan type are required');
      return;
    }
    if (
      selectedApps.length === 1 &&
      isMonthlyPlan() &&
      (!form.monthlyBasePrice || parseFloat(form.monthlyBasePrice) < 0)
    ) {
      toast.error('Valid monthly base price is required for single-app monthly plans');
      return;
    }
    setIsLoading(true);
    try {
      const res = await apiFetch(`${API_BASE}/api/admin/updatePlans/${planToEdit.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          countryCode: form.countryCode,
          monthlyBasePrice:
            selectedApps.length === 1 && isMonthlyPlan()
              ? parseFloat(form.monthlyBasePrice) || null
              : null,
          discountPercent: parseFloat(form.discountPercent) || 0,
        }),
      });
      const responseData = await res.json();
      if (res.ok && responseData.plan) {
        toast.success(responseData.message || 'Plan updated successfully');
        const updatedPlan = convertDTOToPlan(responseData.plan);
        setPlans((prev) =>
          prev
            .map((p) => (p.id === planToEdit.id ? updatedPlan : p))
            .sort((a, b) => {
              const ptA = planTypes.find(
                (pt) => pt.id === (a.plan?.id || a.planTypeMappingId)
              );
              const ptB = planTypes.find(
                (pt) => pt.id === (b.plan?.id || b.planTypeMappingId)
              );
              return (
                (ptA?.planName || '').localeCompare(ptB?.planName || '') ||
                (ptA?.interval || '').localeCompare(ptB?.interval || '')
              );
            })
        );
        closeModal();
      } else {
        throw new Error(responseData.error || 'Update failed');
      }
    } catch (error) {
      toast.error(`Error updating plan: ${error.message}`);
    } finally {
      setIsLoading(false);
      if (selectedApps.length > 0) {
        fetchPlans(selectedApps);
      }
    }
  };

  const openDeleteModal = (planId) => {
    setPlanToDelete(planId);
    setIsDeleteModalOpen(true);
  };

  const openSyncModal = (planId) => {
    setPlanToSync(planId);
    setIsSyncModalOpen(true);
  };

  const openEditModal = (plan) => {
    setPlanToEdit(plan);
    setForm({
      id: plan.id,
      applicationIds: plan.applications.map((app) => app.id),
      planTypeMappingId: plan.plan ? plan.plan.id : plan.planTypeMappingId || '',
      countryCode: plan.countryCode || '',
      monthlyBasePrice: plan.monthlyBasePrice || '',
      discountPercent:
        plan.discountPercent !== undefined ? String(plan.discountPercent) : '0',
      stripePriceId: plan.stripePriceId || '',
    });
    setIsEditModalOpen(true);
  };

  const closeModal = () => {
    setIsDeleteModalOpen(false);
    setIsSyncModalOpen(false);
    setIsEditModalOpen(false);
    setPlanToDelete(null);
    setPlanToSync(null);
    setPlanToEdit(null);
    setForm({
      id: '',
      applicationIds: [],
      planTypeMappingId: '',
      countryCode: '',
      monthlyBasePrice: '',
      discountPercent: '',
      stripePriceId: '',
    });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'monthlyBasePrice' && value !== '' && parseFloat(value) < 0) {
      toast.error('Monthly base price cannot be negative');
      return;
    }
    if (
      name === 'discountPercent' &&
      value !== '' &&
      (parseFloat(value) < 0 || parseFloat(value) > 100)
    ) {
      toast.error('Discount percentage must be between 0 and 100');
      return;
    }
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleAppChange = (appName) => {
    const updatedApps = selectedApps.includes(appName)
      ? selectedApps.filter((name) => name !== appName)
      : [...selectedApps, appName];
    setSelectedApps(updatedApps);
    setForm((prev) => ({
      ...prev,
      applicationIds: updatedApps
        .map((name) => applications.find((app) => app.name === name)?.id)
        .filter(Boolean),
    }));
  };

  const isMonthlyPlan = () => {
    if (!form.planTypeMappingId) return false;
    const selectedPlan = planTypes.find(
      (pt) => pt.id === Number(form.planTypeMappingId)
    );
    return selectedPlan && selectedPlan.interval.toLowerCase() === 'monthly';
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    if (!form.applicationIds.length || !form.planTypeMappingId) {
      toast.error('Applications and plan type are required');
      return;
    }
    if (
      selectedApps.length === 1 &&
      isMonthlyPlan() &&
      (!form.monthlyBasePrice || parseFloat(form.monthlyBasePrice) < 0)
    ) {
      toast.error('Valid monthly base price is required for single-app monthly plans');
      return;
    }
    setIsLoading(true);
    try {
      const res = await apiFetch(`${API_BASE}/api/admin/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          countryCode: form.countryCode,
          monthlyBasePrice:
            selectedApps.length === 1 && isMonthlyPlan()
              ? parseFloat(form.monthlyBasePrice) || null
              : null,
          discountPercent: parseFloat(form.discountPercent) || 0,
        }),
      });
      const responseData = await res.json();
      if (res.ok) {
        if (responseData.message === 'Plan already exists') {
          toast.error(
            `Plan already exists for applications: ${responseData.data.applications
              .map((app) => app.name)
              .join(', ')} and plan type: ${formatPlanType(responseData.data.plan)}`
          );
          return;
        }
        const newPlan = convertDTOToPlan(responseData.data || responseData);
        toast.success('Plan created successfully');
        setPlans((prev) =>
          [...prev, newPlan].sort((a, b) => {
            const ptA = planTypes.find(
              (pt) => pt.id === (a.plan?.id || a.planTypeMappingId)
            );
            const ptB = planTypes.find(
              (pt) => pt.id === (b.plan?.id || b.planTypeMappingId)
            );
            return (
              (ptA?.planName || '').localeCompare(ptB?.planName || '') ||
              (ptA?.interval || '').localeCompare(ptB?.interval || '')
            );
          })
        );
        closeModal();
        if (selectedApps.length) fetchPlans(selectedApps);
      } else {
        throw new Error(responseData.error || 'Create failed');
      }
    } catch (error) {
      toast.error(`Error creating plan: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  const formatPlanType = (planType) => {
    return planType?.planName && planType?.interval
      ? `${planType.planName} (${planType.interval})`
      : planType?.planName || `Plan ${planType?.id || 'Unknown'}`;
  };

  const filteredPlans = selectedCountryFilter
    ? plans.filter((plan) => plan.countryCode === selectedCountryFilter)
    : plans;

  const syncedCount = filteredPlans.filter((p) => Boolean(p.stripePriceId)).length;

  const getCurrencySymbol = () => {
    if (!form.countryCode) return '$';

    const selectedCountry = countries.find(
      (c) => c.countryCode === form.countryCode
    );

    if (selectedCountry?.currencySymbol) {
      return selectedCountry.currencySymbol;
    }

    const symbolMap = {
      IN: '₹',
      US: '$',
      GB: '£',
      EU: '€',
      JP: '¥',
      CN: '¥',
      CA: 'C$',
      AU: 'A$',
    };

    return symbolMap[form.countryCode] || '$';
  };

  return (
    <div className="space-y-6">
      {/* Live Catalog KPI Overview */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Applications</span>
            <AppWindow size={16} className="text-indigo-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 tabular-nums">
            {applications.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {selectedApps.length} selected for lookup
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Plan Types</span>
            <Layers size={16} className="text-indigo-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 tabular-nums">
            {planTypes.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">Billing tiers & intervals</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Matched Plans</span>
            <CreditCard size={16} className="text-indigo-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 tabular-nums">
            {filteredPlans.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {selectedCountryFilter ? `Filtered: ${selectedCountryFilter}` : 'All regions'}
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 text-xs font-medium">
            <span>Stripe Synced</span>
            <CheckCircle2 size={16} className="text-emerald-600" />
          </div>
          <p className="mt-2 text-2xl font-semibold text-slate-900 tabular-nums">
            {syncedCount}
            <span className="text-sm font-normal text-slate-400">
              {' '}
              / {filteredPlans.length}
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-500">Active Stripe price IDs</p>
        </div>
      </div>

      {/* Application Selector */}
      <section className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5 sm:p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Select Applications
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Choose one or more applications to inspect or configure pricing plans
            </p>
          </div>
          {selectedApps.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setSelectedApps([]);
                setForm((prev) => ({ ...prev, applicationIds: [] }));
              }}
              className="text-xs font-medium text-slate-600 hover:text-indigo-600 transition-colors self-start sm:self-auto"
            >
              Clear selection ({selectedApps.length})
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2.5">
          {[...applications]
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((app) => {
              const checked = selectedApps.includes(app.name);
              return (
                <label
                  key={app.id}
                  className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border cursor-pointer transition-all text-sm ${
                    checked
                      ? 'border-indigo-600 bg-indigo-50/60 text-indigo-950 font-medium'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => handleAppChange(app.name)}
                    className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className="truncate">{app.name}</span>
                </label>
              );
            })}
        </div>

        {selectedApps.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500 mr-1">
              Active combination:
            </span>
            {selectedApps.map((name) => (
              <span
                key={name}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-100 text-slate-800 text-xs font-medium border border-slate-200/80"
              >
                {name}
                <button
                  type="button"
                  onClick={() => handleAppChange(name)}
                  aria-label={`Remove ${name}`}
                  className="p-0.5 hover:bg-slate-200 rounded text-slate-500 hover:text-slate-800 transition-colors"
                >
                  <X size={12} />
                </button>
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Plans Section */}
      <section className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-slate-900">
              Pricing Plans{' '}
              <span className="ml-1.5 px-2 py-0.5 text-xs font-medium rounded-full bg-slate-100 text-slate-700 tabular-nums">
                {filteredPlans.length}
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Manage base pricing, regional discounts, and Stripe price synchronization
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            {/* Country Filter Dropdown */}
            <div className="relative flex items-center flex-1 sm:flex-initial">
              <Globe
                size={15}
                className="text-slate-400 absolute left-3 pointer-events-none"
              />
              <select
                value={selectedCountryFilter}
                onChange={(e) => setSelectedCountryFilter(e.target.value)}
                aria-label="Filter plans by country"
                className="w-full sm:w-48 pl-9 pr-8 py-2 text-xs sm:text-sm font-medium bg-slate-50 hover:bg-slate-100/70 border border-slate-200 rounded-lg text-slate-700 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition-all cursor-pointer"
              >
                <option value="">All Countries</option>
                {countries.map((c) => (
                  <option key={c.countryCode} value={c.countryCode}>
                    {c.displayName || c.countryCode}
                    {c.currencyCode ? ` (${c.currencyCode})` : ''}
                  </option>
                ))}
              </select>
            </div>

            {selectedApps.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setForm({
                    id: '',
                    applicationIds: selectedApps
                      .map((n) => applications.find((a) => a.name === n)?.id)
                      .filter(Boolean),
                    planTypeMappingId: '',
                    countryCode: '',
                    monthlyBasePrice: '',
                    discountPercent: '0',
                    stripePriceId: '',
                  });
                  setPlanToEdit(null);
                  setIsEditModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-2xs whitespace-nowrap cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                New Plan
              </button>
            )}
          </div>
        </div>

        <div className="p-5 sm:p-6">
          {isLoading ? (
            <div className="text-center py-16">
              <Loader2 className="w-8 h-8 text-indigo-600 mx-auto animate-spin mb-3" />
              <p className="text-slate-600 text-sm font-medium">Loading plans...</p>
            </div>
          ) : selectedApps.length === 0 ? (
            <div className="text-center py-14 text-slate-500">
              <div className="bg-slate-100 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-3">
                <Plus className="w-5 h-5 text-slate-400" />
              </div>
              <p className="text-sm font-medium text-slate-700">
                Select applications above to view or create plans
              </p>
              <p className="text-xs text-slate-400 mt-1">
                Plans are grouped by exact application combination
              </p>
            </div>
          ) : filteredPlans.length === 0 ? (
            <div className="text-center py-14 text-slate-500">
              <p className="text-sm font-medium text-slate-700">
                No plans found for selected applications
                {selectedCountryFilter ? ` in ${selectedCountryFilter}` : ''}
              </p>
              {selectedCountryFilter && (
                <button
                  type="button"
                  onClick={() => setSelectedCountryFilter('')}
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-indigo-600 cursor-pointer"
                >
                  Reset country filter
                </button>
              )}
              {selectedApps.length > 0 && (
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(true)}
                  className="mt-3 block mx-auto text-xs sm:text-sm text-indigo-600 hover:text-indigo-700 font-medium cursor-pointer"
                >
                  Create a new plan →
                </button>
              )}
            </div>
          ) : (
            <div className="grid gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence>
                {filteredPlans.map((plan) => (
                  <motion.div
                    key={plan.id}
                    layout
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 hover:shadow-xs transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-3.5">
                        <div className="min-w-0">
                          <h3 className="text-base font-semibold text-slate-900 truncate">
                            {formatPlanType(plan.plan)}
                          </h3>
                          <p className="text-xs font-medium text-slate-600 mt-1 truncate">
                            {plan.applications.map((a) => a.name).join(' + ')}
                          </p>
                          <p className="text-[11px] text-slate-500 mt-1">
                            Region:{' '}
                            <span className="font-medium text-slate-700">
                              {countries.find((c) => c.countryCode === plan.countryCode)
                                ?.displayName ||
                                plan.countryCode ||
                                'Global'}
                            </span>
                          </p>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => openEditModal(plan)}
                            aria-label="Edit plan"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => openDeleteModal(plan.id)}
                            aria-label="Delete plan"
                            className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs sm:text-sm bg-slate-50/80 rounded-lg p-3 border border-slate-100">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-500">Base Price</span>
                          <span className="font-medium text-slate-800 tabular-nums">
                            {plan.monthlyBasePrice !== null &&
                            plan.currencyConfig?.currencySymbol
                              ? `${plan.currencyConfig.currencySymbol}${plan.monthlyBasePrice.toFixed(2)}`
                              : plan.formattedPrice || '—'}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-500">Discount</span>
                          <span className="font-medium text-rose-600 tabular-nums">
                            {plan.discountPercent}%
                          </span>
                        </div>
                        <div className="flex justify-between items-center pt-2 border-t border-slate-200/80 font-semibold">
                          <span className="text-slate-700">Final Price</span>
                          <span className="text-emerald-700 tabular-nums">
                            {plan.formattedPrice || '—'}
                          </span>
                        </div>
                      </div>

                      {plan.currencyCode && (
                        <p className="text-[11px] text-slate-500 mt-2">
                          Currency: {plan.currencyCode} (
                          {plan.currencyConfig?.currencySymbol || '?'})
                        </p>
                      )}
                    </div>

                    <div className="mt-4 pt-3 border-t border-slate-100 text-xs flex items-center justify-between">
                      {plan.stripePriceId ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-medium border border-emerald-200/70">
                          <Check className="w-3.5 h-3.5" />
                          Synced with Stripe
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openSyncModal(plan.id)}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200/80 font-medium transition-colors cursor-pointer"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          Sync to Stripe
                        </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* ─── Modals ──────────────────────────────────────────────── */}
      <AnimatePresence>
        {isDeleteModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="bg-white rounded-xl shadow-xl w-full max-w-md border border-slate-200 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900">Delete Plan?</h3>
              </div>

              <div className="p-6">
                <p className="text-sm text-slate-600">
                  This action cannot be undone. The plan will be permanently removed.
                </p>
              </div>

              <div className="flex justify-end gap-2.5 px-6 py-3.5 border-t border-slate-200 bg-slate-50">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleDeletePlan(planToDelete)}
                  disabled={isLoading}
                  className={`px-5 py-2 text-sm font-medium text-white rounded-lg transition-colors flex items-center gap-2 cursor-pointer ${
                    isLoading
                      ? 'bg-slate-400 cursor-not-allowed'
                      : 'bg-rose-600 hover:bg-rose-700'
                  }`}
                >
                  {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                  Delete
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {isSyncModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="bg-white rounded-xl shadow-xl w-full max-w-md border border-slate-200 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 border-b border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900">
                  Sync with Stripe?
                </h3>
              </div>

              <div className="p-6">
                <p className="text-sm text-slate-600">
                  This will create or update the corresponding price object in Stripe.
                </p>
              </div>

              <div className="flex justify-end gap-2.5 px-6 py-3.5 border-t border-slate-200 bg-slate-50">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleStripeSync(planToSync)}
                  disabled={isLoading}
                  className={`px-5 py-2 text-sm font-medium text-white rounded-lg transition-colors flex items-center gap-2 cursor-pointer ${
                    isLoading
                      ? 'bg-slate-400 cursor-not-allowed'
                      : 'bg-emerald-600 hover:bg-emerald-700'
                  }`}
                >
                  {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                  Sync Now
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {isEditModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="bg-white rounded-xl shadow-xl w-full max-w-xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-4 border-b border-slate-200 bg-slate-50/70 flex items-center justify-between shrink-0">
                <h3 className="text-lg font-semibold text-slate-900">
                  {planToEdit ? `Edit Plan #${planToEdit.id}` : 'Create New Plan'}
                </h3>
                <button
                  type="button"
                  onClick={closeModal}
                  className="p-1.5 hover:bg-slate-200/70 rounded-lg transition-colors text-slate-500 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-4 overflow-y-auto">
                <div className="px-4 py-3 bg-slate-50 rounded-lg border border-slate-200">
                  <p className="text-xs font-medium text-slate-500">
                    Applications:{' '}
                    <span className="font-semibold text-slate-900">
                      {selectedApps.join(' + ') || 'None selected'}
                    </span>
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Plan Type <span className="text-rose-600">*</span>
                  </label>
                  <select
                    name="planTypeMappingId"
                    value={form.planTypeMappingId}
                    onChange={handleChange}
                    required
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition bg-white"
                  >
                    <option value="">Select plan type</option>
                    {planTypes.map((pt) => (
                      <option key={pt.id} value={pt.id}>
                        {formatPlanType(pt)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Country <span className="text-rose-600">*</span>
                  </label>
                  <select
                    name="countryCode"
                    value={form.countryCode || ''}
                    onChange={handleChange}
                    required
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition bg-white"
                  >
                    <option value="">Select Country</option>
                    {countries.map((c) => (
                      <option key={c.countryCode} value={c.countryCode}>
                        {c.displayName || c.countryCode} ({c.currencySymbol}{' '}
                        {c.currencyCode})
                      </option>
                    ))}
                  </select>
                </div>

                {selectedApps.length === 1 && isMonthlyPlan() && (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1.5">
                      Monthly Base Price
                    </label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 text-sm">
                        {getCurrencySymbol()}
                      </div>
                      <input
                        type="number"
                        name="monthlyBasePrice"
                        value={form.monthlyBasePrice}
                        onChange={handleChange}
                        step="0.01"
                        min="0"
                        required
                        className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Discount (%)
                  </label>
                  <input
                    type="number"
                    name="discountPercent"
                    value={form.discountPercent}
                    onChange={handleChange}
                    min="0"
                    max="100"
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1.5">
                    Stripe Price ID (optional)
                  </label>
                  <input
                    type="text"
                    name="stripePriceId"
                    value={form.stripePriceId || ''}
                    onChange={handleChange}
                    placeholder="price_xxxxxxxxxxxxxxxx"
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-lg font-mono text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition bg-slate-50"
                  />
                  <p className="mt-1 text-xs text-slate-500">
                    Will be auto-filled after first successful sync
                  </p>
                </div>
              </div>

              <div className="flex justify-end gap-2.5 px-6 py-3.5 border-t border-slate-200 bg-slate-50 shrink-0">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => (planToEdit ? handleUpdatePlan() : handleSubmit())}
                  disabled={isLoading}
                  className={`px-5 py-2 text-sm font-medium text-white rounded-lg transition-colors flex items-center gap-2 cursor-pointer ${
                    isLoading
                      ? 'bg-slate-400 cursor-not-allowed'
                      : 'bg-indigo-600 hover:bg-indigo-700'
                  }`}
                >
                  {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                  {planToEdit ? 'Update Plan' : 'Create Plan'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default AdminPlanManager;