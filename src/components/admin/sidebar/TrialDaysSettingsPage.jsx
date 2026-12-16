// import React, { useState, useEffect, useCallback } from 'react';
// import { motion } from 'framer-motion';
// import { Loader, Save, Home } from 'lucide-react';
// import { useNavigate } from "react-router-dom";
// import { apiFetch } from '../dashboard/api';

// const ToastNotification = ({ message, type, isVisible }) => {
//   if (!isVisible) return null;
//   const bg = type === 'success' ? 'bg-emerald-600' : 'bg-rose-600';
//   return (
//     <div className={`fixed bottom-6 right-6 px-6 py-3.5 rounded-lg shadow-xl text-white font-medium z-50 
//                      transition-all duration-300 ${bg}`}>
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
//         exit={{ opacity: 0, scale: 0.96 }}
//         className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden border border-slate-200"
//         onClick={(e) => e.stopPropagation()}
//       >
//         <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
//           <h3 className="text-xl font-semibold text-slate-900">{title}</h3>
//           <button 
//             onClick={onClose} 
//             className="p-1.5 hover:bg-slate-100 rounded-full transition text-slate-500 hover:text-slate-700"
//           >
//             <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//               <path d="M18 6 6 18M6 6l12 12" />
//             </svg>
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
//     </div>
//   );
// };

// const TrialDaysSettingsPage = () => {
//   const [value, setValue] = useState('0');
//   const [description, setDescription] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [toastMessage, setToastMessage] = useState('');
//   const [toastType, setToastType] = useState('success');
//   const [isToastVisible, setIsToastVisible] = useState(false);
//   const [isEditModalOpen, setIsEditModalOpen] = useState(false);
//   const navigate = useNavigate();

//   const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

//   const showToast = useCallback((message, type = 'success', duration = 3800) => {
//     setIsToastVisible(false);
//     setTimeout(() => {
//       setToastMessage(message);
//       setToastType(type);
//       setIsToastVisible(true);
//     }, 80);
//     clearTimeout(window.trialToastTimer);
//     window.trialToastTimer = setTimeout(() => setIsToastVisible(false), duration);
//   }, []);

//   useEffect(() => {
//         const token = localStorage.getItem("token");
//         if (!token) {
//           navigate("/login");
//         }
//   }, []);
  

//   useEffect(() => {
//     loadSetting();
//   }, []);

//   const loadSetting = async () => {
//     setLoading(true);
//     try {
//       const res = await apiFetch(`${API_BASE_URL}/api/admin/getTrail/subscription.trial-days`, {
//         method: 'GET',
//         headers: { 'Accept': 'application/json' },
//       });

//       if (!res.ok) throw new Error(`Status: ${res.status}`);

//       const data = await res.json();
//       setValue(data.value || '0');
//       setDescription(data.description || '');
//       showToast(`Current trial: ${data.value || '0'} days`, 'success');
//     } catch (err) {
//       console.error(err);
//       showToast('Failed to load trial setting', 'error');
//       setValue('0');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSave = async () => {
//     const num = parseInt(value.trim(), 10);
//     if (isNaN(num) || num < 0 || num > 730) {
//       showToast('Value must be 0–730 days', 'error');
//       return;
//     }

//     setSaving(true);
//     try {
//       const payload = {
//         key: 'subscription.trial-days',
//         value: num.toString(),
//         description: description.trim() || 'Global trial period in days for first-time subscribers (0 = disabled)',
//       };

//       const res = await apiFetch(`${API_BASE_URL}/api/admin/updateTrail`, {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//           'Accept': 'application/json',
//         },
//         body: JSON.stringify(payload),
//       });

//       if (!res.ok) {
//         const errData = await res.json().catch(() => ({}));
//         throw new Error(errData.message || `Status: ${res.status}`);
//       }

//       showToast(`Trial updated to ${num} days`, 'success');
//       loadSetting();
//       setIsEditModalOpen(false);
//     } catch (err) {
//       console.error(err);
//       showToast(err.message || 'Save failed', 'error');
//     } finally {
//       setSaving(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-slate-50 flex items-center justify-center">
//         <div className="text-center">
//           <Loader className="w-10 h-10 text-slate-600 animate-spin mx-auto mb-3" />
//           <p className="text-slate-600">Loading configuration…</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <>
//       <div className="min-h-screen bg-slate-50/70">
//         <div className="max-w-4xl mx-auto px-5 sm:px-6 lg:px-8 py-10 lg:py-14">
//           {/* Header */}
//           <div className="mb-10 flex items-start justify-between">
                      
//                       {/* Left Side */}
//                       <div>
//                         <h1 className="text-3xl font-semibold text-slate-900">
//                           Trial Period
//                         </h1>
//                         <p className="mt-2 text-slate-600">
//                           Set the default free trial duration offered to new subscribers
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

//           {/* Main Card */}
//           <motion.div
//             initial={{ opacity: 0, y: 12 }}
//             animate={{ opacity: 1, y: 0 }}
//             className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden"
//           >
//             {/* Card Header */}
//             <div className="px-6 py-5 border-b border-slate-200 bg-slate-50/70">
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//                 <div>
//                   <h2 className="text-xl font-semibold text-slate-900">Free Trial Duration</h2>
//                   <p className="text-sm text-slate-600 mt-0.5">
//                     Applies automatically to first-time subscriptions only
//                   </p>
//                 </div>
//                 <button
//                   onClick={() => setIsEditModalOpen(true)}
//                   className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 text-white text-sm font-medium rounded-lg hover:bg-slate-900 transition shadow-sm"
//                 >
//                   <Save className="w-4 h-4" />
//                   Edit Settings
//                 </button>
//               </div>
//             </div>

//             {/* Content */}
//             <div className="p-6 sm:p-8">
//               <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
//                 <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
//                   <div>
//                     <h3 className="text-lg font-medium text-slate-900">Current Setting</h3>
//                     <p className="text-sm text-slate-500 mt-1">
//                       Duration offered on first subscription
//                     </p>
//                   </div>
//                   <div className="text-5xl font-bold text-slate-800 tabular-nums">
//                     {value}
//                     <span className="text-2xl font-medium text-slate-500 ml-1">days</span>
//                   </div>
//                 </div>

//                 <div className="mt-6 pt-5 border-t border-slate-200 text-sm text-slate-600">
//                   <strong>Tip:</strong> Use <strong>0</strong> to disable free trials for all new users.<br />
//                   Recommended range: 0–90 days. Maximum: 730 days (≈2 years).
//                 </div>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>

//       {/* Edit Modal */}
//       <Modal
//         isOpen={isEditModalOpen}
//         onClose={() => setIsEditModalOpen(false)}
//         title="Edit Trial Period"
//         onSubmit={handleSave}
//         submitButtonText={saving ? 'Saving…' : 'Save Changes'}
//         isSubmitting={saving}
//       >
//         <div className="space-y-6">
//           <div>
//             <label className="block text-sm font-medium text-slate-700 mb-2">
//               Trial Duration (days)
//             </label>
//             <input
//               type="number"
//               min="0"
//               max="730"
//               value={value}
//               onChange={(e) => setValue(e.target.value)}
//               placeholder="14, 30, 60…"
//               className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:border-slate-500 focus:ring-1 focus:ring-slate-500 outline-none transition disabled:opacity-60"
//             />
//             <p className="mt-1.5 text-xs text-slate-500">
//               0 = disabled • Suggested: 0–90 days
//             </p>
//           </div>

//           <div>
//             <label className="block text-sm font-medium text-slate-700 mb-2">
//               Internal Note / Description
//             </label>
//             <textarea
//               value={description}
//               onChange={(e) => setDescription(e.target.value)}
//               placeholder="Global trial period in days for first-time subscribers (0 = disabled)"
//               rows={3}
//               className="w-full px-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:border-slate-500 focus:ring-1 focus:ring-slate-500 outline-none transition resize-none"
//             />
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

// export default TrialDaysSettingsPage;











import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Loader2, Edit, Clock, CheckCircle2, Ban, X, Info } from 'lucide-react';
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
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        className="bg-white rounded-xl shadow-xl w-full max-w-md overflow-hidden border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/70">
          <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 hover:bg-slate-200/70 rounded-lg transition-colors text-slate-500 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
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
    </div>
  );
};

const TrialDaysSettingsPage = () => {
  const [value, setValue] = useState('0');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastType, setToastType] = useState('success');
  const [isToastVisible, setIsToastVisible] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const navigate = useNavigate();
  const { setPageTitle } = useAdminLayout();

  useEffect(() => {
    setPageTitle('Trial Days Settings');
    return () => setPageTitle(null);
  }, [setPageTitle]);

  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

  const showToast = useCallback((message, type = 'success', duration = 3800) => {
    setIsToastVisible(false);
    setTimeout(() => {
      setToastMessage(message);
      setToastType(type);
      setIsToastVisible(true);
    }, 80);
    clearTimeout(window.trialToastTimer);
    window.trialToastTimer = setTimeout(() => setIsToastVisible(false), duration);
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login-admin');
    }
  }, [navigate]);

  useEffect(() => {
    loadSetting();
  }, []);

  const loadSetting = async () => {
    setLoading(true);
    try {
      const res = await apiFetch(
        `${API_BASE_URL}/api/admin/getTrail/subscription.trial-days`,
        {
          method: 'GET',
          headers: { Accept: 'application/json' },
        }
      );

      if (!res.ok) throw new Error(`Status: ${res.status}`);

      const data = await res.json();
      setValue(data.value || '0');
      setDescription(data.description || '');
      showToast(`Current trial: ${data.value || '0'} days`, 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to load trial setting', 'error');
      setValue('0');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    const num = parseInt(value.trim(), 10);
    if (isNaN(num) || num < 0 || num > 730) {
      showToast('Value must be 0–730 days', 'error');
      return;
    }

    setSaving(true);
    try {
      const payload = {
        key: 'subscription.trial-days',
        value: num.toString(),
        description:
          description.trim() ||
          'Global trial period in days for first-time subscribers (0 = disabled)',
      };

      const res = await apiFetch(`${API_BASE_URL}/api/admin/updateTrail`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || `Status: ${res.status}`);
      }

      showToast(`Trial updated to ${num} days`, 'success');
      loadSetting();
      setIsEditModalOpen(false);
    } catch (err) {
      console.error(err);
      showToast(err.message || 'Save failed', 'error');
    } finally {
      setSaving(false);
    }
  };

  const numericDays = parseInt(value, 10) || 0;
  const isTrialEnabled = numericDays > 0;

  if (loading) {
    return (
      <div className="bg-white rounded-xl border border-slate-200 p-16 flex flex-col items-center justify-center text-slate-500">
        <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mb-2.5" />
        <p className="text-sm font-medium">Loading trial configuration…</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Live Status Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Configured Trial Length</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {numericDays}{' '}
              <span className="text-sm font-normal text-slate-500">
                {numericDays === 1 ? 'day' : 'days'}
              </span>
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Clock size={20} />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Trial Eligibility Status</p>
            <div className="mt-1.5">
              {isTrialEnabled ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  Enabled for New Subscribers
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200/80">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                  Disabled (0 Days)
                </span>
              )}
            </div>
          </div>
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              isTrialEnabled
                ? 'bg-emerald-50 text-emerald-600'
                : 'bg-slate-100 text-slate-500'
            }`}
          >
            {isTrialEnabled ? <CheckCircle2 size={20} /> : <Ban size={20} />}
          </div>
        </div>
      </div>

      {/* Main Configuration Card */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden"
      >
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-slate-900">
              Free Trial Duration
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Applies automatically to first-time subscriptions across eligible plans
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsEditModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-xs sm:text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors shadow-2xs cursor-pointer self-start sm:self-auto"
          >
            <Edit className="w-4 h-4" />
            Edit Settings
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="bg-slate-50/90 rounded-xl p-5 border border-slate-200/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-semibold text-slate-900">
                  Global Trial Setting
                </h3>
                <span className="px-2 py-0.5 rounded bg-white border border-slate-200 font-mono text-[11px] text-slate-600">
                  subscription.trial-days
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600">
                {description ||
                  'Global trial period in days for first-time subscribers (0 = disabled)'}
              </p>
            </div>

            <div className="flex items-baseline gap-1.5 shrink-0">
              <span className="text-3xl sm:text-4xl font-bold text-slate-900 tabular-nums">
                {value}
              </span>
              <span className="text-sm font-medium text-slate-500">days</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-lg bg-indigo-50/50 border border-indigo-100 px-4 py-3 text-xs sm:text-sm text-slate-600">
            <Info size={16} className="text-indigo-600 shrink-0 mt-0.5" />
            <div>
              Use <strong className="text-slate-900">0</strong> to disable free trials
              for all new users. Recommended range: <strong className="text-slate-900">0–90 days</strong>{' '}
              (maximum allowed: 730 days).
            </div>
          </div>
        </div>
      </motion.div>

      {/* Edit Modal */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        title="Edit Trial Period"
        onSubmit={handleSave}
        submitButtonText={saving ? 'Saving…' : 'Save Changes'}
        isSubmitting={saving}
      >
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Trial Duration (days)
            </label>
            <input
              type="number"
              min="0"
              max="730"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="14, 30, 60…"
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition disabled:opacity-60"
            />
            <p className="mt-1.5 text-xs text-slate-500">
              0 = disabled • Suggested: 0–90 days
            </p>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1.5">
              Internal Note / Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Global trial period in days for first-time subscribers (0 = disabled)"
              rows={3}
              className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition resize-none"
            />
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

export default TrialDaysSettingsPage;