// import { useState, useEffect } from 'react';
// import adminApi from '../../../services/adminApi';
// import { Plus, Edit2, Trash2, X, Globe, Loader2, Home } from 'lucide-react';
// import { toast } from 'react-toastify';
// import { useNavigate } from "react-router-dom";
// import { getCountries, createCountry, updateCountry, deleteCountry } from '../../../services/adminApi';

// export default function CurrencyConfigManager() {
//   const [countries, setCountries] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [form, setForm] = useState({
//     countryCode: '',
//     currencyCode: '',
//     currencySymbol: '',
//     currencySymbolPosition: 'prefix',
//     displayName: '',
//     locationKeywords: '',
//     isActive: true,
//     mandateRequired: false,
//     paymentMethods: 'CARD',
//   });
//   const [editingCode, setEditingCode] = useState(null);
//   const [submitting, setSubmitting] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//       const token = localStorage.getItem("token");
//       if (!token) {
//         navigate("/login");
//       }
//   }, [navigate]);

//   useEffect(() => {
//     loadCountries();
//   }, []);

//   const loadCountries = async () => {
//     setLoading(true);
//     try {
//       // const res = await adminApi.get('/api/admin/getCountries');
//       const data = await getCountries();
//       setCountries(data || []);
//     } catch (err) {
//       toast.error('Failed to load countries');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleInput = (e) => {
//     const { name, value, type, checked } = e.target;
//     setForm((prev) => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value,
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setSubmitting(true);
//     try {
//       if (editingCode) {
//         // await adminApi.put('/api/admin/updateCountries', form, {
//         //   params: { countryCode: editingCode },
//         // });
//         await updateCountry(editingCode, form);
//         toast.success('Updated');
//       } else {
//         // await adminApi.post('/api/admin/saveCountries', form);
//         await createCountry(form);
//         toast.success('Added');
//       }
//       resetForm();
//       loadCountries();
//     } catch (err) {
//       toast.error(err.response?.data?.message || 'Save failed');
//     } finally {
//       setSubmitting(false);
//     }
//   };

//   const handleEdit = (country) => {
//     setEditingCode(country.countryCode);
//     setForm({
//       countryCode: country.countryCode,
//       currencyCode: country.currencyCode,
//       currencySymbol: country.currencySymbol,
//       currencySymbolPosition: country.currencySymbolPosition || 'prefix',
//       displayName: country.displayName || '',
//       locationKeywords: country.locationKeywords || '',
//       isActive: country.isActive ?? true,
//       mandateRequired: country.mandateRequired ?? false,
//       paymentMethods: country.paymentMethods || 'CARD',
//     });
//   };

//   const handleDelete = async (code) => {
//     if (!window.confirm(`Delete ${code}?`)) return;
//     try {
//       // await adminApi.delete('/api/admin/deleteCountries', {
//       //   params: { countryCode: code },
//       // });
//       await deleteCountry(code);
//       toast.success('Deleted');
//       loadCountries();
//     } catch {
//       toast.error('Delete failed');
//     }
//   };

//   const resetForm = () => {
//     setEditingCode(null);
//     setForm({
//       countryCode: '',
//       currencyCode: '',
//       currencySymbol: '',
//       currencySymbolPosition: 'prefix',
//       displayName: '',
//       locationKeywords: '',
//       isActive: true,
//       mandateRequired: false,
//       paymentMethods: 'CARD',
//     });
//   };

//   return (
//     <div className="space-y-10 pb-16 pt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       {/* Header */}
//       <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
//         <div className="flex items-center gap-3">
//           <button
//             onClick={() => navigate("/admin")}
//             className="p-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition">
//             <Home size={20} />
//           </button>
//           <div className="p-2.5 bg-slate-100 text-slate-700 rounded-md">
//             <Globe className="w-6 h-6" />
//           </div>
//           <div>
//             <h1 className="text-2xl font-semibold text-slate-900">Regions & Currency</h1>
//             <p className="text-sm text-slate-600 mt-0.5">
//               Manage supported countries, currencies and subscription payment rules
//             </p>
//           </div>
          
//         </div>

//         {!editingCode && (
//           <button
//             onClick={resetForm}
//             className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800 text-white rounded-lg hover:bg-slate-900 transition font-medium text-sm shadow-sm"
//           >
//             <Plus size={18} />
//             Add Country
//           </button>
//         )}
//       </div>

//       {/* Form */}
//       <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
//         <div className="px-6 py-5 border-b border-slate-200">
//           <h2 className="text-lg font-semibold text-slate-900">
//             {editingCode ? 'Edit Country' : 'New Country'}
//           </h2>
//         </div>

//         <form onSubmit={handleSubmit} className="p-6">
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1.5">
//                 Country Code <span className="text-rose-600">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="countryCode"
//                 value={form.countryCode}
//                 onChange={handleInput}
//                 maxLength={2}
//                 disabled={!!editingCode}
//                 className="block w-full rounded-md border-slate-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm py-2.5 px-3 disabled:bg-slate-50 disabled:text-slate-500"
//                 placeholder="IN"
//                 required
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1.5">
//                 Currency Code <span className="text-rose-600">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="currencyCode"
//                 value={form.currencyCode}
//                 onChange={handleInput}
//                 maxLength={3}
//                 className="block w-full rounded-md border-slate-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm py-2.5 px-3"
//                 placeholder="INR"
//                 required
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1.5">
//                 Currency Symbol <span className="text-rose-600">*</span>
//               </label>
//               <input
//                 type="text"
//                 name="currencySymbol"
//                 value={form.currencySymbol}
//                 onChange={handleInput}
//                 className="block w-full rounded-md border-slate-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm py-2.5 px-3"
//                 placeholder="₹"
//                 required
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1.5">Symbol Position</label>
//               <select
//                 name="currencySymbolPosition"
//                 value={form.currencySymbolPosition}
//                 onChange={handleInput}
//                 className="block w-full rounded-md border-slate-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm py-2.5 px-3"
//               >
//                 <option value="prefix">Prefix — ₹ 100</option>
//                 <option value="suffix">Suffix — 100 ₹</option>
//               </select>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1.5">Display Name</label>
//               <input
//                 type="text"
//                 name="displayName"
//                 value={form.displayName}
//                 onChange={handleInput}
//                 className="block w-full rounded-md border-slate-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm py-2.5 px-3"
//                 placeholder="India"
//               />
//             </div>

//             <div className="md:col-span-2 lg:col-span-3">
//               <label className="block text-sm font-medium text-slate-700 mb-1.5">
//                 Location Keywords
//               </label>
//               <textarea
//                 name="locationKeywords"
//                 value={form.locationKeywords}
//                 onChange={handleInput}
//                 rows={2}
//                 className="block w-full rounded-md border-slate-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm py-2.5 px-3"
//                 placeholder="IN, INDIA, BENGALURU, MUMBAI ..."
//               />
//               <p className="mt-1.5 text-xs text-slate-500">
//                 Comma-separated — used for auto-detection
//               </p>
//             </div>

//             <div className="flex items-center gap-3">
//               <input
//                 id="mandate"
//                 type="checkbox"
//                 name="mandateRequired"
//                 checked={form.mandateRequired}
//                 onChange={handleInput}
//                 className="h-4 w-4 rounded border-slate-300 text-slate-600 focus:ring-slate-500"
//               />
//               <label htmlFor="mandate" className="text-sm text-slate-700 font-medium">
//                 Mandate required (recurring) (For India auto-debit regulations)
//               </label>
//             </div>

//             <div className="flex items-center gap-3">
//               <input
//                 id="active"
//                 type="checkbox"
//                 name="isActive"
//                 checked={form.isActive}
//                 onChange={handleInput}
//                 className="h-4 w-4 rounded border-slate-300 text-slate-600 focus:ring-slate-500"
//               />
//               <label htmlFor="active" className="text-sm text-slate-700 font-medium">
//                 Active
//               </label>
//             </div>

//             <div className="lg:col-span-2">
//               <label className="block text-sm font-medium text-slate-700 mb-1.5">
//                 Payment Methods
//               </label>
//               <input
//                 type="text"
//                 name="paymentMethods"
//                 value={form.paymentMethods}
//                 onChange={handleInput}
//                 className="block w-full rounded-md border-slate-300 shadow-sm focus:border-slate-500 focus:ring-slate-500 sm:text-sm py-2.5 px-3"
//                 placeholder="CARD,UPI,NETBANKING"
//               />
//               <p className="mt-1.5 text-xs text-slate-500">Comma-separated (default: CARD)</p>
//             </div>
//           </div>

//           <div className="mt-10 flex flex-wrap gap-4">
//             <button
//               type="submit"
//               disabled={submitting}
//               className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium text-white transition text-sm shadow-sm ${
//                 submitting
//                   ? 'bg-slate-400 cursor-not-allowed'
//                   : 'bg-slate-800 hover:bg-slate-900'
//               }`}
//             >
//               {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
//               {submitting ? 'Saving...' : editingCode ? 'Update' : 'Add'}
//             </button>

//             {editingCode && (
//               <button
//                 type="button"
//                 onClick={resetForm}
//                 className="inline-flex items-center gap-2 px-6 py-2.5 border border-slate-300 rounded-lg font-medium text-slate-700 hover:bg-slate-50 transition text-sm"
//               >
//                 <X size={16} />
//                 Cancel
//               </button>
//             )}
//           </div>
//         </form>
//       </div>

//       {/* Table */}
//       <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
//         <div className="px-6 py-5 border-b border-slate-200">
//           <h2 className="text-lg font-semibold text-slate-900">Configured Regions</h2>
//         </div>

//         {loading ? (
//           <div className="py-20 flex justify-center">
//             <Loader2 className="w-10 h-10 text-slate-500 animate-spin" />
//           </div>
//         ) : countries.length === 0 ? (
//           <div className="py-16 text-center text-slate-500 text-sm">
//             No countries added yet
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-slate-200">
//               <thead className="bg-slate-50">
//                 <tr>
//                   <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Code</th>
//                   <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Currency</th>
//                   <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Symbol</th>
//                   <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Position</th>
//                   <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Name</th>
//                   <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">Methods</th>
//                   <th className="px-6 py-3.5 text-center text-xs font-semibold text-slate-600 uppercase tracking-wide">Mandate</th>
//                   <th className="px-6 py-3.5 text-center text-xs font-semibold text-slate-600 uppercase tracking-wide">Status</th>
//                   <th className="px-6 py-3.5 text-right text-xs font-semibold text-slate-600 uppercase tracking-wide">Actions</th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-200">
//                 {countries.map((c) => (
//                   <tr key={c.countryCode} className="hover:bg-slate-50/60 transition-colors">
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{c.countryCode}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{c.currencyCode}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{c.currencySymbol}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 capitalize">{c.currencySymbolPosition}</td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600">{c.displayName || '—'}</td>
//                     <td className="px-6 py-4 text-sm text-slate-600">{c.paymentMethods || 'CARD'}</td>
//                     <td className="px-6 py-4 text-center">
//                       <span
//                         className={`inline-flex px-2.5 py-0.5 text-xs font-medium rounded-full ${
//                           c.mandateRequired
//                             ? 'bg-amber-100 text-amber-800'
//                             : 'bg-slate-100 text-slate-700'
//                         }`}
//                       >
//                         {c.mandateRequired ? 'Yes' : 'No'}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 text-center">
//                       <span
//                         className={`inline-flex px-2.5 py-0.5 text-xs font-medium rounded-full ${
//                           c.isActive
//                             ? 'bg-emerald-100 text-emerald-800'
//                             : 'bg-rose-100 text-rose-800'
//                         }`}
//                       >
//                         {c.isActive ? 'Active' : 'Inactive'}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                       <button
//                         onClick={() => handleEdit(c)}
//                         className="text-slate-600 hover:text-slate-900 mr-4"
//                       >
//                         <Edit2 size={18} />
//                       </button>
//                       <button
//                         onClick={() => handleDelete(c.countryCode)}
//                         className="text-rose-600 hover:text-rose-800"
//                       >
//                         <Trash2 size={18} />
//                       </button>
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }








import { useState, useEffect } from 'react';
import {
  Plus,
  Edit2,
  Trash2,
  X,
  Globe,
  Loader2,
  CheckCircle2,
  ShieldAlert,
} from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import {
  getCountries,
  createCountry,
  updateCountry,
  deleteCountry,
} from '../../../services/adminApi';
import { useAdminLayout } from '../dashboard/AdminLayout';

export default function CurrencyConfigManager() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    countryCode: '',
    currencyCode: '',
    currencySymbol: '',
    currencySymbolPosition: 'prefix',
    displayName: '',
    locationKeywords: '',
    isActive: true,
    mandateRequired: false,
    paymentMethods: 'CARD',
  });
  const [editingCode, setEditingCode] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { setPageTitle } = useAdminLayout();

  useEffect(() => {
    setPageTitle('Currency Configuration');
    return () => setPageTitle(null);
  }, [setPageTitle]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login-admin');
    }
  }, [navigate]);

  useEffect(() => {
    loadCountries();
  }, []);

  const loadCountries = async () => {
    setLoading(true);
    try {
      const data = await getCountries();
      setCountries(data || []);
    } catch (err) {
      toast.error('Failed to load countries');
    } finally {
      setLoading(false);
    }
  };

  const handleInput = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingCode) {
        await updateCountry(editingCode, form);
        toast.success('Updated');
      } else {
        await createCountry(form);
        toast.success('Added');
      }
      resetForm();
      loadCountries();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (country) => {
    setEditingCode(country.countryCode);
    setForm({
      countryCode: country.countryCode,
      currencyCode: country.currencyCode,
      currencySymbol: country.currencySymbol,
      currencySymbolPosition: country.currencySymbolPosition || 'prefix',
      displayName: country.displayName || '',
      locationKeywords: country.locationKeywords || '',
      isActive: country.isActive ?? true,
      mandateRequired: country.mandateRequired ?? false,
      paymentMethods: country.paymentMethods || 'CARD',
    });
  };

  const handleDelete = async (code) => {
    if (!window.confirm(`Delete ${code}?`)) return;
    try {
      await deleteCountry(code);
      toast.success('Deleted');
      loadCountries();
    } catch {
      toast.error('Delete failed');
    }
  };

  const resetForm = () => {
    setEditingCode(null);
    setForm({
      countryCode: '',
      currencyCode: '',
      currencySymbol: '',
      currencySymbolPosition: 'prefix',
      displayName: '',
      locationKeywords: '',
      isActive: true,
      mandateRequired: false,
      paymentMethods: 'CARD',
    });
  };

  const activeRegionsCount = countries.filter((c) => c.isActive).length;
  const mandateRegionsCount = countries.filter((c) => c.mandateRequired).length;

  return (
    <div className="space-y-6">
      {/* Summary KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Configured Regions</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {countries.length}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Globe size={20} />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Active Regions</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {activeRegionsCount}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 size={20} />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Mandate Required</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {mandateRegionsCount}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
            <ShieldAlert size={20} />
          </div>
        </div>
      </div>

      {/* Country / Currency Configuration Form */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-slate-900">
              {editingCode ? `Edit Country (${editingCode})` : 'New Country Configuration'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Configure regional currency formatting, auto-detection keywords, and payment methods
            </p>
          </div>

          {!editingCode && (
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors font-medium text-xs sm:text-sm cursor-pointer self-start sm:self-auto"
            >
              <Plus size={15} />
              Reset Form
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-5 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Country Code <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                name="countryCode"
                value={form.countryCode}
                onChange={handleInput}
                maxLength={2}
                disabled={!!editingCode}
                className="block w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono uppercase focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition disabled:bg-slate-100 disabled:text-slate-500"
                placeholder="IN"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Currency Code <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                name="currencyCode"
                value={form.currencyCode}
                onChange={handleInput}
                maxLength={3}
                className="block w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono uppercase focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition"
                placeholder="INR"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Currency Symbol <span className="text-rose-600">*</span>
              </label>
              <input
                type="text"
                name="currencySymbol"
                value={form.currencySymbol}
                onChange={handleInput}
                className="block w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition"
                placeholder="₹"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Symbol Position
              </label>
              <select
                name="currencySymbolPosition"
                value={form.currencySymbolPosition}
                onChange={handleInput}
                className="block w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition"
              >
                <option value="prefix">Prefix — ₹ 100</option>
                <option value="suffix">Suffix — 100 ₹</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Display Name
              </label>
              <input
                type="text"
                name="displayName"
                value={form.displayName}
                onChange={handleInput}
                className="block w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition"
                placeholder="India"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Payment Methods
              </label>
              <input
                type="text"
                name="paymentMethods"
                value={form.paymentMethods}
                onChange={handleInput}
                className="block w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition"
                placeholder="CARD,UPI,NETBANKING"
              />
              <p className="mt-1 text-[11px] text-slate-500">
                Comma-separated (default: CARD)
              </p>
            </div>

            <div className="md:col-span-2 lg:col-span-3">
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Location Keywords
              </label>
              <textarea
                name="locationKeywords"
                value={form.locationKeywords}
                onChange={handleInput}
                rows={2}
                className="block w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition"
                placeholder="IN, INDIA, BENGALURU, MUMBAI ..."
              />
              <p className="mt-1 text-[11px] text-slate-500">
                Comma-separated — used for regional auto-detection
              </p>
            </div>

            <div className="md:col-span-2 lg:col-span-3 flex flex-wrap items-center gap-6 pt-1">
              <label
                htmlFor="mandate"
                className="inline-flex items-center gap-2.5 cursor-pointer select-none"
              >
                <input
                  id="mandate"
                  type="checkbox"
                  name="mandateRequired"
                  checked={form.mandateRequired}
                  onChange={handleInput}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-xs sm:text-sm text-slate-700 font-medium">
                  Mandate required (recurring) (For India auto-debit regulations)
                </span>
              </label>

              <label
                htmlFor="active"
                className="inline-flex items-center gap-2.5 cursor-pointer select-none"
              >
                <input
                  id="active"
                  type="checkbox"
                  name="isActive"
                  checked={form.isActive}
                  onChange={handleInput}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-xs sm:text-sm text-slate-700 font-medium">
                  Active
                </span>
              </label>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5">
            {editingCode && (
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-200 bg-white rounded-lg font-medium text-slate-700 hover:bg-slate-50 transition-colors text-xs sm:text-sm cursor-pointer"
              >
                <X size={15} />
                Cancel
              </button>
            )}

            <button
              type="submit"
              disabled={submitting}
              className={`inline-flex items-center gap-2 px-5 py-2 rounded-lg font-medium text-white transition-colors text-xs sm:text-sm shadow-2xs cursor-pointer ${
                submitting
                  ? 'bg-slate-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              {submitting ? 'Saving...' : editingCode ? 'Update Country' : 'Add Country'}
            </button>
          </div>
        </form>
      </div>

      {/* Configured Regions Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-2xs">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-slate-900">
              Configured Regions{' '}
              <span className="ml-1.5 px-2 py-0.5 text-xs font-medium rounded-full bg-slate-100 text-slate-700 tabular-nums">
                {countries.length}
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Active regional billing configurations and supported payment instruments
            </p>
          </div>
        </div>

        {loading ? (
          <div className="py-16 flex flex-col items-center justify-center text-slate-500">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin mb-2.5" />
            <p className="text-sm font-medium">Loading regions...</p>
          </div>
        ) : countries.length === 0 ? (
          <div className="py-14 text-center text-slate-500 text-sm">
            No countries added yet
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50/90">
                <tr>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Code
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Currency
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Symbol
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Position
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Methods
                  </th>
                  <th className="px-5 py-3.5 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Mandate
                  </th>
                  <th className="px-5 py-3.5 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-5 py-3.5 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {countries.map((c) => (
                  <tr
                    key={c.countryCode}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-5 py-3.5 whitespace-nowrap text-sm font-mono font-semibold text-slate-900">
                      {c.countryCode}
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-sm font-mono text-slate-700">
                      {c.currencyCode}
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-sm font-medium text-slate-800">
                      {c.currencySymbol}
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-xs font-medium text-slate-600 capitalize">
                      {c.currencySymbolPosition}
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-sm text-slate-700">
                      {c.displayName || '—'}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-mono text-slate-600">
                      {c.paymentMethods || 'CARD'}
                    </td>
                    <td className="px-5 py-3.5 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex px-2.5 py-0.5 text-xs font-medium rounded-full border ${
                          c.mandateRequired
                            ? 'bg-amber-50 text-amber-800 border-amber-200/70'
                            : 'bg-slate-100 text-slate-600 border-slate-200/70'
                        }`}
                      >
                        {c.mandateRequired ? 'Yes' : 'No'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-center whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium rounded-full border ${
                          c.isActive
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200/70'
                            : 'bg-rose-50 text-rose-700 border-rose-200/70'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            c.isActive ? 'bg-emerald-500' : 'bg-rose-500'
                          }`}
                        />
                        {c.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-right text-sm font-medium">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleEdit(c)}
                          aria-label={`Edit ${c.countryCode}`}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 transition-colors cursor-pointer"
                        >
                          <Edit2 size={15} />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(c.countryCode)}
                          aria-label={`Delete ${c.countryCode}`}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}