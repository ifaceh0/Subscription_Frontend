// import React, { useState, useEffect, useCallback } from 'react';
// import { motion } from 'framer-motion';
// import {
//   Loader, X, Edit, Plus, Home
// } from 'lucide-react';
// import { useNavigate } from "react-router-dom";
// import { apiFetch } from '../dashboard/api';

// const ToastNotification = ({ message, type, isVisible }) => {
//   if (!isVisible) return null;
//   const bg = type === 'success' ? 'bg-emerald-600' : 'bg-rose-600';
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       className={`fixed bottom-6 right-6 px-6 py-3.5 rounded-lg shadow-xl text-white font-medium z-50 ${bg}`}
//     >
//       {message}
//     </motion.div>
//   );
// };

// const Modal = ({ isOpen, onClose, title, children, onSubmit, submitButtonText, isSubmitting }) => {
//   if (!isOpen) return null;

//   return (
//     <motion.div
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm"
//       onClick={onClose}
//     >
//       <motion.div
//         initial={{ scale: 0.96, opacity: 0 }}
//         animate={{ scale: 1, opacity: 1 }}
//         className="bg-white rounded-xl shadow-2xl w-full max-w-md border border-slate-200 overflow-hidden"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
//           <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
//           <button onClick={onClose} className="p-1.5 hover:bg-slate-100 rounded-full transition">
//             <X className="w-5 h-5 text-slate-500" />
//           </button>
//         </div>

//         <div className="p-6 space-y-6">{children}</div>

//         {onSubmit && (
//           <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-200 bg-slate-50">
//             <button
//               onClick={onClose}
//               disabled={isSubmitting}
//               className="px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-lg transition disabled:opacity-50"
//             >
//               Cancel
//             </button>
//             <button
//               onClick={onSubmit}
//               disabled={isSubmitting}
//               className={`px-6 py-2 text-sm font-medium text-white rounded-lg transition flex items-center gap-2 shadow-sm
//                           ${isSubmitting ? 'bg-slate-400 cursor-not-allowed' : 'bg-slate-800 hover:bg-slate-900'}`}
//             >
//               {isSubmitting && <Loader className="w-4 h-4" />}
//               {submitButtonText}
//             </button>
//           </div>
//         )}
//       </motion.div>
//     </motion.div>
//   );
// };

// const PlanTypeManager = () => {
//   const [planTypes, setPlanTypes] = useState([]);
//   const [form, setForm] = useState({ id: null, planName: '', description: '', interval: 'Monthly', monthCount: 1 });
//   const [isLoading, setIsLoading] = useState(true);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isEditModalOpen, setIsEditModalOpen] = useState(false);
//   const [isCreatingNew, setIsCreatingNew] = useState(false);
//   const [toastMessage, setToastMessage] = useState('');
//   const [toastType, setToastType] = useState('success');
//   const [isToastVisible, setIsToastVisible] = useState(false);
//   const navigate = useNavigate();

//   const intervals = ['Monthly', 'Quarterly', 'Yearly'];

//   const showToast = useCallback((message, type = 'success', duration = 3200) => {
//     setIsToastVisible(false);
//     setTimeout(() => {
//       setToastMessage(message);
//       setToastType(type);
//       setIsToastVisible(true);
//     }, 100);
//     clearTimeout(window.toastTimer);
//     window.toastTimer = setTimeout(() => setIsToastVisible(false), duration);
//   }, []);

//   const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

//   useEffect(() => {
//       const token = localStorage.getItem("token");
//       if (!token) {
//         navigate("/login");
//       }
//   }, []);

//   useEffect(() => {
//     const fetchPlanTypes = async () => {
//       setIsLoading(true);
//       try {
//         const res = await apiFetch(`${API_BASE_URL}/api/admin/plan-types`);
//         if (!res.ok) throw new Error('Failed to load');
//         const data = await res.json();
//         setPlanTypes(data || []);
//       } catch (err) {
//         showToast('Could not load plan types', 'error');
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchPlanTypes();
//   }, [showToast]);

//   const openCreateModal = () => {
//     setIsCreatingNew(true);
//     setForm({ id: null, planName: '', description: '', interval: 'Monthly', monthCount: 1 });
//     setIsEditModalOpen(true);
//   };

//   const openEditModal = (plan) => {
//     setIsCreatingNew(false);
//     setForm({ ...plan, monthCount: plan.monthCount || 1 });
//     setIsEditModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsEditModalOpen(false);
//     setTimeout(() => {
//       setForm({ id: null, planName: '', description: '', interval: 'Monthly', monthCount: 1 });
//     }, 300);
//   };

//   const handleIntervalChange = (e) => {
//     const val = e.target.value;
//     const months = val === 'Quarterly' ? 3 : val === 'Yearly' ? 12 : 1;
//     setForm(prev => ({ ...prev, interval: val, monthCount: months }));
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async () => {
//     if (!form.planName.trim() || !form.description.trim()) {
//       showToast('Plan name and description are required', 'error');
//       return;
//     }

//     setIsSubmitting(true);
//     try {
//       const payload = {
//         planName: form.planName.trim(),
//         description: form.description.trim(),
//         interval: form.interval,
//         monthCount: Number(form.monthCount),
//       };

//       const url = isCreatingNew
//         ? `${API_BASE_URL}/api/admin/createPlanType`
//         : `${API_BASE_URL}/api/admin/updatePlanType/${form.id}`;
//       const method = isCreatingNew ? 'POST' : 'PUT';

//       const res = await apiFetch(url, {
//         method,
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) {
//         const err = await res.json().catch(() => ({}));
//         throw new Error(err.message || 'Failed');
//       }

//       const saved = await res.json();
//       const plan = saved.data || saved;

//       setPlanTypes(prev =>
//         isCreatingNew
//           ? [...prev, plan]
//           : prev.map(p => p.id === plan.id ? plan : p)
//       );

//       showToast(`Plan "${plan.planName}" ${isCreatingNew ? 'created' : 'updated'}`, 'success');
//       closeModal();
//     } catch (err) {
//       showToast(err.message || 'Operation failed', 'error');
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <>
//       <div className="min-h-screen bg-slate-50/70 pb-12">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

//           {/* Header */}
//           <div className="mb-10 flex items-start justify-between">
                      
//                       {/* Left Side */}
//                       <div>
//                         <h1 className="text-3xl font-semibold text-slate-900">
//                           Plan Types
//                         </h1>
//                         <p className="mt-2 text-slate-600">
//                           Manage subscription billing cycles and intervals
//                         </p>
//                       </div>
          
//                       {/* Right Side - Home Button */}
//                       <button
//                         onClick={() => navigate("/admin")}
//                         className="p-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition"
//                       >
//                         <Home size={20} />
//                       </button>
//                     </div>

//           {/* Main content */}
//           <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
//             {/* Header bar */}
//             <div className="px-6 py-5 border-b border-slate-200 bg-slate-50/60">
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//                 <h2 className="text-xl font-semibold text-slate-900">
//                   Available Plans <span className="text-slate-500 font-normal">({planTypes.length})</span>
//                 </h2>
//                 <button
//                   onClick={openCreateModal}
//                   className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 text-white text-sm font-medium rounded-lg hover:bg-slate-900 transition shadow-sm"
//                 >
//                   <Plus className="w-4 h-4" />
//                   Add Plan Type
//                 </button>
//               </div>
//             </div>

//             {/* Body */}
//             <div className="p-6 lg:p-8">
//               {isLoading ? (
//                 <div className="text-center py-20 text-slate-500">
//                   <Loader className="w-10 h-10 animate-spin mx-auto mb-3" />
//                   <p>Loading plan types…</p>
//                 </div>
//               ) : planTypes.length === 0 ? (
//                 <div className="text-center py-20 text-slate-500">
//                   <div className="mx-auto w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
//                     <Plus className="w-8 h-8 text-slate-400" />
//                   </div>
//                   <p className="text-lg font-medium text-slate-700 mb-2">No plan types defined yet</p>
//                   <button
//                     onClick={openCreateModal}
//                     className="text-slate-700 hover:text-slate-900 font-medium"
//                   >
//                     Create your first plan type →
//                   </button>
//                 </div>
//               ) : (
//                 <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//                   {planTypes.map((plan) => (
//                     <motion.div
//                       key={plan.id}
//                       initial={{ opacity: 0, y: 8 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       className="bg-white border border-slate-200 rounded-lg p-6 hover:border-slate-300 hover:shadow transition-all group"
//                     >
//                       <div className="flex justify-between items-start mb-4">
//                         <h3 className="text-lg font-semibold text-slate-900">{plan.planName}</h3>
//                         <button
//                           onClick={() => openEditModal(plan)}
//                           className="opacity-60 hover:opacity-100 transition p-1.5 -m-1.5 rounded hover:bg-slate-100"
//                         >
//                           <Edit className="w-4 h-4 text-slate-600" />
//                         </button>
//                       </div>

//                       <p className="text-sm text-slate-600 mb-6 line-clamp-3">
//                         {plan.description || 'No description'}
//                       </p>

//                       <div className="flex items-center justify-between text-sm">
//                         <span className="inline-flex px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-medium">
//                           {plan.interval}
//                         </span>
//                         <span className="font-semibold text-slate-800 tabular-nums">
//                           {plan.monthCount} {plan.monthCount === 1 ? 'month' : 'months'}
//                         </span>
//                       </div>
//                     </motion.div>
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Modal */}
//       <Modal
//         isOpen={isEditModalOpen}
//         onClose={closeModal}
//         title={isCreatingNew ? 'New Plan Type' : 'Edit Plan Type'}
//         onSubmit={handleSubmit}
//         submitButtonText={isSubmitting ? 'Saving…' : (isCreatingNew ? 'Create' : 'Update')}
//         isSubmitting={isSubmitting}
//       >
//         <div className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-slate-700 mb-2">
//               Plan Name
//             </label>
//             <input
//               type="text"
//               name="planName"
//               value={form.planName}
//               onChange={handleChange}
//               placeholder="e.g. Professional, Team"
//               className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:border-slate-500 focus:ring-1 focus:ring-slate-500 outline-none transition"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-slate-700 mb-2">
//               Description
//             </label>
//             <textarea
//               name="description"
//               rows={3}
//               value={form.description}
//               onChange={handleChange}
//               placeholder="Brief explanation of what this plan includes…"
//               className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:border-slate-500 focus:ring-1 focus:ring-slate-500 outline-none transition resize-none"
//               required
//             />
//           </div>

//           <div className="grid grid-cols-2 gap-5">
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-2">
//                 Billing Interval
//               </label>
//               <select
//                 name="interval"
//                 value={form.interval}
//                 onChange={handleIntervalChange}
//                 className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:border-slate-500 focus:ring-1 focus:ring-slate-500 bg-white outline-none transition"
//               >
//                 {intervals.map(i => (
//                   <option key={i} value={i}>{i}</option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-2">
//                 Duration (months)
//               </label>
//               <div className="w-full px-4 py-2.5 border border-slate-200 rounded-lg bg-slate-50 text-slate-700 font-medium text-center">
//                 {form.monthCount}
//               </div>
//             </div>
//           </div>
//         </div>
//       </Modal>

//       <ToastNotification
//         message={toastMessage}
//         type={toastType}
//         isVisible={isToastVisible}
//       />
//     </>
//   );
// };

// export default PlanTypeManager;












import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, X, Edit, Plus, Layers, CalendarRange } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../dashboard/api';
import { useAdminLayout } from '../dashboard/AdminLayout';

const ToastNotification = ({ message, type, isVisible }) => {
  if (!isVisible) return null;
  const bg = type === 'success' ? 'bg-emerald-600' : 'bg-rose-600';
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      role="status"
      className={`fixed bottom-6 right-6 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-medium z-50 ${bg}`}
    >
      {message}
    </motion.div>
  );
};

const Modal = ({ isOpen, onClose, title, children, onSubmit, submitButtonText, isSubmitting }) => {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white rounded-xl shadow-xl w-full max-w-md border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/70">
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 hover:bg-slate-200/70 rounded-lg transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4 text-slate-500" />
          </button>
        </div>

        <div className="p-6 space-y-4">{children}</div>

        {onSubmit && (
          <div className="flex justify-end gap-2.5 px-6 py-3.5 border-t border-slate-200 bg-slate-50">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors disabled:opacity-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onSubmit}
              disabled={isSubmitting}
              className={`px-5 py-2 text-sm font-medium text-white rounded-lg transition-colors flex items-center gap-2 shadow-2xs cursor-pointer ${
                isSubmitting
                  ? 'bg-slate-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {submitButtonText}
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

const PlanTypeManager = () => {
  const [planTypes, setPlanTypes] = useState([]);
  const [form, setForm] = useState({
    id: null,
    planName: '',
    description: '',
    interval: 'Monthly',
    monthCount: 1,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isCreatingNew, setIsCreatingNew] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  const [isToastVisible, setIsToastVisible] = useState(false);
  const navigate = useNavigate();
  const { setPageTitle } = useAdminLayout();

  useEffect(() => {
    setPageTitle('Plan Types');
    return () => setPageTitle(null);
  }, [setPageTitle]);

  const intervals = ['Monthly', 'Quarterly', 'Yearly'];

  const showToast = useCallback((message, type = 'success', duration = 3200) => {
    setIsToastVisible(false);
    setTimeout(() => {
      setToastMessage(message);
      setToastType(type);
      setIsToastVisible(true);
    }, 100);
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => setIsToastVisible(false), duration);
  }, []);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login-admin');
    }
  }, [navigate]);

  useEffect(() => {
    const fetchPlanTypes = async () => {
      setIsLoading(true);
      try {
        const res = await apiFetch(`${API_BASE_URL}/api/admin/plan-types`);
        if (!res.ok) throw new Error('Failed to load');
        const data = await res.json();
        setPlanTypes(data || []);
      } catch (err) {
        showToast('Could not load plan types', 'error');
      } finally {
        setIsLoading(false);
      }
    };
    fetchPlanTypes();
  }, [API_BASE_URL, showToast]);

  const openCreateModal = () => {
    setIsCreatingNew(true);
    setForm({
      id: null,
      planName: '',
      description: '',
      interval: 'Monthly',
      monthCount: 1,
    });
    setIsEditModalOpen(true);
  };

  const openEditModal = (plan) => {
    setIsCreatingNew(false);
    setForm({ ...plan, monthCount: plan.monthCount || 1 });
    setIsEditModalOpen(true);
  };

  const closeModal = () => {
    setIsEditModalOpen(false);
    setTimeout(() => {
      setForm({
        id: null,
        planName: '',
        description: '',
        interval: 'Monthly',
        monthCount: 1,
      });
    }, 300);
  };

  const handleIntervalChange = (e) => {
    const val = e.target.value;
    const months = val === 'Quarterly' ? 3 : val === 'Yearly' ? 12 : 1;
    setForm((prev) => ({ ...prev, interval: val, monthCount: months }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    if (!form.planName.trim() || !form.description.trim()) {
      showToast('Plan name and description are required', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        planName: form.planName.trim(),
        description: form.description.trim(),
        interval: form.interval,
        monthCount: Number(form.monthCount),
      };

      const url = isCreatingNew
        ? `${API_BASE_URL}/api/admin/createPlanType`
        : `${API_BASE_URL}/api/admin/updatePlanType/${form.id}`;
      const method = isCreatingNew ? 'POST' : 'PUT';

      const res = await apiFetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Failed');
      }

      const saved = await res.json();
      const plan = saved.data || saved;

      setPlanTypes((prev) =>
        isCreatingNew
          ? [...prev, plan]
          : prev.map((p) => (p.id === plan.id ? plan : p))
      );

      showToast(
        `Plan "${plan.planName}" ${isCreatingNew ? 'created' : 'updated'}`,
        'success'
      );
      closeModal();
    } catch (err) {
      showToast(err.message || 'Operation failed', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const monthlyCount = planTypes.filter(
    (p) => (p.interval || '').toLowerCase() === 'monthly'
  ).length;
  const quarterlyCount = planTypes.filter(
    (p) => (p.interval || '').toLowerCase() === 'quarterly'
  ).length;
  const yearlyCount = planTypes.filter(
    (p) => (p.interval || '').toLowerCase() === 'yearly'
  ).length;

  return (
    <div className="space-y-6">
      {/* Live Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Total Plan Types</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {planTypes.length}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Layers size={20} />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Monthly</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {monthlyCount}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
            <CalendarRange size={18} />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Quarterly</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {quarterlyCount}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
            <CalendarRange size={18} />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Yearly</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {yearlyCount}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center">
            <CalendarRange size={18} />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-slate-900">
              Available Plan Types{' '}
              <span className="ml-1.5 px-2 py-0.5 text-xs font-medium rounded-full bg-slate-100 text-slate-700 tabular-nums">
                {planTypes.length}
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Define subscription billing tiers, intervals, and month durations
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-2xs cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            Add Plan Type
          </button>
        </div>

        <div className="p-5 sm:p-6">
          {isLoading ? (
            <div className="text-center py-16 text-slate-500">
              <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mx-auto mb-3" />
              <p className="text-sm font-medium">Loading plan types…</p>
            </div>
          ) : planTypes.length === 0 ? (
            <div className="text-center py-14 text-slate-500">
              <div className="mx-auto w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <Plus className="w-6 h-6 text-slate-400" />
              </div>
              <p className="text-sm font-medium text-slate-700 mb-1.5">
                No plan types defined yet
              </p>
              <button
                type="button"
                onClick={openCreateModal}
                className="text-xs sm:text-sm text-indigo-600 hover:text-indigo-700 font-medium cursor-pointer"
              >
                Create your first plan type →
              </button>
            </div>
          ) : (
            <div className="grid gap-4 sm:gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence>
                {planTypes.map((plan) => (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-300 hover:shadow-xs transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start gap-2 mb-2.5">
                        <h3 className="text-base font-semibold text-slate-900">
                          {plan.planName}
                        </h3>
                        <button
                          type="button"
                          onClick={() => openEditModal(plan)}
                          aria-label={`Edit ${plan.planName}`}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors cursor-pointer shrink-0"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="text-xs sm:text-sm text-slate-600 mb-5 line-clamp-3">
                        {plan.description || 'No description'}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs sm:text-sm">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/70 font-medium">
                        {plan.interval}
                      </span>
                      <span className="font-semibold text-slate-800 tabular-nums">
                        {plan.monthCount}{' '}
                        {plan.monthCount === 1 ? 'month' : 'months'}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={closeModal}
        title={isCreatingNew ? 'New Plan Type' : 'Edit Plan Type'}
        onSubmit={handleSubmit}
        submitButtonText={
          isSubmitting ? 'Saving…' : isCreatingNew ? 'Create' : 'Update'
        }
        isSubmitting={isSubmitting}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Plan Name <span className="text-rose-600">*</span>
            </label>
            <input
              type="text"
              name="planName"
              value={form.planName}
              onChange={handleChange}
              placeholder="e.g. Professional, Team"
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Description <span className="text-rose-600">*</span>
            </label>
            <textarea
              name="description"
              rows={3}
              value={form.description}
              onChange={handleChange}
              placeholder="Brief explanation of what this plan includes…"
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition resize-none"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Billing Interval
              </label>
              <select
                name="interval"
                value={form.interval}
                onChange={handleIntervalChange}
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 bg-white outline-none transition"
              >
                {intervals.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Duration (months)
              </label>
              <div className="w-full px-3.5 py-2 border border-slate-200 rounded-lg bg-slate-50 text-slate-800 font-semibold text-sm text-center tabular-nums">
                {form.monthCount}
              </div>
            </div>
          </div>
        </div>
      </Modal>

      <ToastNotification
        message={toastMessage}
        type={toastType}
        isVisible={isToastVisible}
      />
    </div>
  );
};

export default PlanTypeManager;