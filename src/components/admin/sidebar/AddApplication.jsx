// import React, { useState, useEffect, useCallback } from 'react';
// import { motion } from 'framer-motion';
// import { Loader2, RefreshCw, Plus, X, Edit } from 'lucide-react';
// import { useNavigate } from "react-router-dom";
// import { Home } from "lucide-react";
// import { apiFetch } from '../dashboard/api';

// const ToastNotification = ({ message, type, isVisible }) => {
//   if (!isVisible) return null;
//   const bg = type === 'success' ? 'bg-emerald-600' : 'bg-rose-600';
//   return (
//     <div className={`fixed bottom-6 right-6 px-6 py-3.5 rounded-lg shadow-xl text-white font-medium z-50 transition-all ${bg}`}>
//       {message}
//     </div>
//   );
// };

// const Modal = ({ isOpen, onClose, title, children, onSubmit, submitButtonText, isSubmitting }) => {
//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm" onClick={onClose}>
//       <motion.div
//         initial={{ opacity: 0, scale: 0.96 }}
//         animate={{ opacity: 1, scale: 1 }}
//         className="bg-white rounded-xl shadow-2xl w-full max-w-md border border-slate-200 overflow-hidden"
//         onClick={e => e.stopPropagation()}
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
//               {isSubmitting && <Loader2 className="w-4 h-4" />}
//               {submitButtonText}
//             </button>
//           </div>
//         )}
//       </motion.div>
//     </div>
//   );
// };

// const ApplicationManager = () => {
//   const [applications, setApplications] = useState([]);
//   const [form, setForm] = useState({ id: null, name: '', stripeProductId: '' });
//   const [isLoading, setIsLoading] = useState(true);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [isEditModalOpen, setIsEditModalOpen] = useState(false);
//   const [isCreatingNew, setIsCreatingNew] = useState(false);
//   const [toastMessage, setToastMessage] = useState('');
//   const [toastType, setToastType] = useState('success');
//   const [isToastVisible, setIsToastVisible] = useState(false);
//   const navigate = useNavigate();

//   const showToast = useCallback((message, type = 'success', duration = 3200) => {
//     setIsToastVisible(false);
//     setTimeout(() => {
//       setToastMessage(message);
//       setToastType(type);
//       setIsToastVisible(true);
//     }, 80);
//     clearTimeout(window.toastTimer);
//     window.toastTimer = setTimeout(() => setIsToastVisible(false), duration);
//   }, []);

//   const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) {
//       navigate("/login");
//     }
//   }, []);

//   useEffect(() => {
//     const fetchApplications = async () => {
//       setIsLoading(true);
//       try {
//         const res = await apiFetch(`${API_BASE_URL}/api/admin/applications`);
//         if (!res.ok) throw new Error('Failed to load applications');
//         const data = await res.json();
//         setApplications(data || []);
//       } catch (err) {
//         showToast('Could not load applications', 'error');
//       } finally {
//         setIsLoading(false);
//       }
//     };
//     fetchApplications();
//   }, [showToast]);

//   const handleSyncStripe = async (app) => {
//     setIsSubmitting(true);
//     try {
//       const res = await apiFetch(`${API_BASE_URL}/api/admin/sync-stripe-app`, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(app),
//       });

//       if (!res.ok) {
//         const err = await res.json().catch(() => ({}));
//         throw new Error(err.error || 'Sync failed');
//       }

//       const result = await res.json();
//       setApplications(prev =>
//         prev.map(a => a.id === app.id ? { ...a, stripeProductId: result.stripeProductId } : a)
//       );

//       showToast(`${app.name} synced with Stripe`, 'success');
//     } catch (err) {
//       showToast(err.message || 'Sync failed', 'error');
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const openCreateModal = () => {
//     setIsCreatingNew(true);
//     setForm({ id: null, name: '', stripeProductId: '' });
//     setIsEditModalOpen(true);
//   };

//   const openEditModal = (app) => {
//     setIsCreatingNew(false);
//     setForm(app);
//     setIsEditModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsEditModalOpen(false);
//     setTimeout(() => setForm({ id: null, name: '', stripeProductId: '' }), 300);
//   };

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm(prev => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = async () => {
//     if (!form.name.trim()) {
//       showToast('Application name is required', 'error');
//       return;
//     }

//     setIsSubmitting(true);
//     try {
//       const payload = {
//         name: form.name.trim(),
//         stripeProductId: form.stripeProductId?.trim() || null,
//       };

//       const url = isCreatingNew
//         ? `${API_BASE_URL}/api/admin/createApp`
//         : `${API_BASE_URL}/api/admin/updateApp/${form.id}`;
//       const method = isCreatingNew ? 'POST' : 'PUT';

//       const res = await apiFetch(url, {
//         method,
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) {
//         const err = await res.json().catch(() => ({}));
//         throw new Error(err.message || 'Save failed');
//       }

//       const saved = await res.json();
//       const app = saved.data || saved;

//       setApplications(prev =>
//         isCreatingNew ? [...prev, app] : prev.map(a => a.id === app.id ? app : a)
//       );

//       showToast(`Application "${app.name}" ${isCreatingNew ? 'created' : 'updated'}`, 'success');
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
            
//             {/* Left Side */}
//             <div>
//               <h1 className="text-3xl font-semibold text-slate-900">
//                 Applications
//               </h1>
//               <p className="mt-2 text-slate-600">
//                 Manage subscription-enabled applications and their Stripe integration
//               </p>
//             </div>

//             {/* Right Side - Home Button */}
//             <button
//               onClick={() => navigate("/admin")}
//               className="p-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition"
//             >
//               <Home size={20} />
//             </button>
//           </div>

//           {/* Main container */}
//           <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
//             {/* Top bar */}
//             <div className="px-6 py-5 border-b border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//               <h2 className="text-xl font-semibold text-slate-900">
//                 Registered Applications <span className="text-slate-500 font-normal">({applications.length})</span>
//               </h2>

//               <button
//                 onClick={openCreateModal}
//                 className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 text-white text-sm font-medium rounded-lg hover:bg-slate-900 transition shadow-sm"
//               >
//                 <Plus className="w-4 h-4" />
//                 Add Application
//               </button>
//             </div>

//             {/* Content area */}
//             <div className="p-6 lg:p-8">
//               {isLoading ? (
//                 <div className="text-center py-20 text-slate-500">
//                   <Loader2 className="w-10 h-10 animate-spin mx-auto mb-4" />
//                   <p>Loading applications…</p>
//                 </div>
//               ) : applications.length === 0 ? (
//                 <div className="text-center py-20 text-slate-500">
//                   <div className="mx-auto w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
//                     <Plus className="w-8 h-8 text-slate-400" />
//                   </div>
//                   <p className="text-lg font-medium text-slate-700 mb-2">No applications registered yet</p>
//                   <button
//                     onClick={openCreateModal}
//                     className="text-slate-700 hover:text-slate-900 font-medium"
//                   >
//                     Add your first application →
//                   </button>
//                 </div>
//               ) : (
//                 <div className="space-y-4">
//                   {applications.map((app) => (
//                     <motion.div
//                       key={app.id}
//                       initial={{ opacity: 0, y: 6 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       className="bg-white border border-slate-200 rounded-lg p-5 hover:border-slate-300 hover:shadow transition-all group flex flex-col sm:flex-row sm:items-center justify-between gap-4"
//                     >
//                       <div className="flex-1 min-w-0">
//                         <div className="flex items-center gap-3">
//                           <h3 className="text-lg font-medium text-slate-900 truncate">{app.name}</h3>
//                           <span className="text-xs text-slate-500 font-mono">#{app.id}</span>
//                         </div>

//                         <div className="mt-1.5 text-sm font-mono">
//                           <span className="text-slate-500">Stripe Product ID:</span>{' '}
//                           <span className={app.stripeProductId ? 'text-emerald-700' : 'text-slate-400'}>
//                             {app.stripeProductId || 'Not synced'}
//                           </span>
//                         </div>
//                       </div>

//                       <div className="flex items-center gap-3">
//                         <button
//                           onClick={() => openEditModal(app)}
//                           className="p-2.5 rounded-lg hover:bg-slate-100 transition text-slate-600 hover:text-slate-900"
//                           title="Edit"
//                         >
//                           <Edit className="w-5 h-5" />
//                         </button>

//                         <button
//                           onClick={() => handleSyncStripe(app)}
//                           disabled={isSubmitting}
//                           className={`p-2.5 rounded-lg transition ${
//                             isSubmitting
//                               ? 'opacity-50 cursor-not-allowed bg-slate-100'
//                               : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
//                           }`}
//                           title="Sync with Stripe"
//                         >
//                           <RefreshCw className="w-5 h-5" />
//                         </button>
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
//         title={isCreatingNew ? 'New Application' : 'Edit Application'}
//         onSubmit={handleSubmit}
//         submitButtonText={isSubmitting ? 'Saving…' : (isCreatingNew ? 'Create' : 'Update')}
//         isSubmitting={isSubmitting}
//       >
//         <div className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-slate-700 mb-2">
//               Application Name
//             </label>
//             <input
//               type="text"
//               name="name"
//               value={form.name}
//               onChange={handleChange}
//               placeholder="e.g. Loyalty Program, Premium Features"
//               className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:border-slate-500 focus:ring-1 focus:ring-slate-500 outline-none transition"
//               required
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-slate-700 mb-2">
//               Stripe Product ID
//             </label>
//             <input
//               type="text"
//               name="stripeProductId"
//               value={form.stripeProductId || ''}
//               onChange={handleChange}
//               placeholder="prod_xxxxxxxxxxxxxxxx"
//               className="w-full px-4 py-2.5 border border-slate-300 rounded-lg font-mono text-sm focus:border-slate-500 focus:ring-1 focus:ring-slate-500 outline-none transition bg-slate-50"
//             />
//             <p className="mt-1.5 text-xs text-slate-500">
//               Leave empty → will be filled automatically after first Stripe sync
//             </p>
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

// export default ApplicationManager;








import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, RefreshCw, Plus, X, Edit, CheckCircle2, AppWindow } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../dashboard/api';
import { useAdminLayout } from '../dashboard/AdminLayout';

const ToastNotification = ({ message, type, isVisible }) => {
  if (!isVisible) return null;
  const bg = type === 'success' ? 'bg-emerald-600' : 'bg-rose-600';
  return (
    <div
      role="status"
      className={`fixed bottom-6 right-6 px-5 py-3 rounded-xl shadow-lg text-white text-sm font-medium z-50 transition-all ${bg}`}
    >
      {message}
    </div>
  );
};

const Modal = ({ isOpen, onClose, title, children, onSubmit, submitButtonText, isSubmitting }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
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

        <div className="p-6 space-y-5">{children}</div>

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
    </div>
  );
};

const ApplicationManager = () => {
  const [applications, setApplications] = useState([]);
  const [form, setForm] = useState({ id: null, name: '', stripeProductId: '' });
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
    setPageTitle('Applications');
    return () => setPageTitle(null);
  }, [setPageTitle]);

  const showToast = useCallback((message, type = 'success', duration = 3200) => {
    setIsToastVisible(false);
    setTimeout(() => {
      setToastMessage(message);
      setToastType(type);
      setIsToastVisible(true);
    }, 80);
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
    const fetchApplications = async () => {
      setIsLoading(true);
      try {
        const res = await apiFetch(`${API_BASE_URL}/api/admin/applications`);
        if (!res.ok) throw new Error('Failed to load applications');
        const data = await res.json();
        setApplications(data || []);
      } catch (err) {
        showToast('Could not load applications', 'error');
      } finally {
        setIsLoading(false);
      }
    };
    fetchApplications();
  }, [API_BASE_URL, showToast]);

  const handleSyncStripe = async (app) => {
    setIsSubmitting(true);
    try {
      const res = await apiFetch(`${API_BASE_URL}/api/admin/sync-stripe-app`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(app),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Sync failed');
      }

      const result = await res.json();
      setApplications((prev) =>
        prev.map((a) =>
          a.id === app.id ? { ...a, stripeProductId: result.stripeProductId } : a
        )
      );

      showToast(`${app.name} synced with Stripe`, 'success');
    } catch (err) {
      showToast(err.message || 'Sync failed', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const openCreateModal = () => {
    setIsCreatingNew(true);
    setForm({ id: null, name: '', stripeProductId: '' });
    setIsEditModalOpen(true);
  };

  const openEditModal = (app) => {
    setIsCreatingNew(false);
    setForm(app);
    setIsEditModalOpen(true);
  };

  const closeModal = () => {
    setIsEditModalOpen(false);
    setTimeout(() => setForm({ id: null, name: '', stripeProductId: '' }), 300);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    if (!form.name.trim()) {
      showToast('Application name is required', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        name: form.name.trim(),
        stripeProductId: form.stripeProductId?.trim() || null,
      };

      const url = isCreatingNew
        ? `${API_BASE_URL}/api/admin/createApp`
        : `${API_BASE_URL}/api/admin/updateApp/${form.id}`;
      const method = isCreatingNew ? 'POST' : 'PUT';

      const res = await apiFetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Save failed');
      }

      const saved = await res.json();
      const app = saved.data || saved;

      setApplications((prev) =>
        isCreatingNew ? [...prev, app] : prev.map((a) => (a.id === app.id ? app : a))
      );

      showToast(
        `Application "${app.name}" ${isCreatingNew ? 'created' : 'updated'}`,
        'success'
      );
      closeModal();
    } catch (err) {
      showToast(err.message || 'Operation failed', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const syncedCount = applications.filter((a) => Boolean(a.stripeProductId)).length;

  return (
    <div className="space-y-6">
      {/* Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Registered Applications</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {applications.length}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <AppWindow size={20} />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Stripe Product Synced</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {syncedCount}
              <span className="text-sm font-normal text-slate-400">
                {' '}
                / {applications.length}
              </span>
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 size={20} />
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        {/* Top bar */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-slate-900">
              Applications Catalog{' '}
              <span className="ml-1.5 px-2 py-0.5 text-xs font-medium rounded-full bg-slate-100 text-slate-700 tabular-nums">
                {applications.length}
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Manage subscription-enabled applications and their Stripe product mappings
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-2xs cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            Add Application
          </button>
        </div>

        {/* Content area */}
        <div className="p-5 sm:p-6">
          {isLoading ? (
            <div className="text-center py-16 text-slate-500">
              <Loader2 className="w-8 h-8 animate-spin text-indigo-600 mx-auto mb-3" />
              <p className="text-sm font-medium">Loading applications…</p>
            </div>
          ) : applications.length === 0 ? (
            <div className="text-center py-14 text-slate-500">
              <div className="mx-auto w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                <Plus className="w-6 h-6 text-slate-400" />
              </div>
              <p className="text-sm font-medium text-slate-700 mb-1.5">
                No applications registered yet
              </p>
              <button
                type="button"
                onClick={openCreateModal}
                className="text-xs sm:text-sm text-indigo-600 hover:text-indigo-700 font-medium cursor-pointer"
              >
                Add your first application →
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
              <AnimatePresence>
                {applications.map((app) => (
                  <motion.div
                    key={app.id}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white px-5 py-4 hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-sm sm:text-base font-semibold text-slate-900 truncate">
                          {app.name}
                        </h3>
                        <span className="text-xs text-slate-400 font-mono">
                          #{app.id}
                        </span>
                        {app.stripeProductId ? (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                            Synced
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-700 border border-amber-200/70">
                            Unsynced
                          </span>
                        )}
                      </div>

                      <div className="mt-1.5 text-xs font-mono flex items-center gap-1.5 truncate">
                        <span className="text-slate-500 font-sans">Stripe Product ID:</span>
                        <span
                          className={
                            app.stripeProductId
                              ? 'text-slate-800 font-medium'
                              : 'text-slate-400'
                          }
                        >
                          {app.stripeProductId || 'Not synced'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                      <button
                        type="button"
                        onClick={() => openEditModal(app)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
                        title="Edit"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSyncStripe(app)}
                        disabled={isSubmitting}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                          isSubmitting
                            ? 'opacity-50 cursor-not-allowed bg-slate-100 text-slate-400 border-slate-200'
                            : 'bg-indigo-50/70 text-indigo-700 border-indigo-200/80 hover:bg-indigo-100 cursor-pointer'
                        }`}
                        title="Sync with Stripe"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Sync Stripe</span>
                      </button>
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
        title={isCreatingNew ? 'New Application' : 'Edit Application'}
        onSubmit={handleSubmit}
        submitButtonText={
          isSubmitting ? 'Saving…' : isCreatingNew ? 'Create' : 'Update'
        }
        isSubmitting={isSubmitting}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Application Name
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Loyalty Program, Premium Features"
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Stripe Product ID
            </label>
            <input
              type="text"
              name="stripeProductId"
              value={form.stripeProductId || ''}
              onChange={handleChange}
              placeholder="prod_xxxxxxxxxxxxxxxx"
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg font-mono text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition bg-slate-50"
            />
            <p className="mt-1.5 text-xs text-slate-500">
              Leave empty → will be filled automatically after first Stripe sync
            </p>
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

export default ApplicationManager;