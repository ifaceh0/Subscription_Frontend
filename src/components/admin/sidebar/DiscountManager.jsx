// import { useState, useEffect } from 'react';
// import adminApi from '../../../services/adminApi';
// import { Plus, Trash2, Search, Mail, Tag, Loader2, Calendar, X, Home } from 'lucide-react';
// import { toast } from 'react-toastify';
// import { useNavigate } from "react-router-dom";
// import { getDiscounts, assignDiscount, removeDiscount } from '../../../services/adminApi';

// export default function DiscountManager() {
//   const [discounts, setDiscounts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [actionLoading, setActionLoading] = useState(false);
//   const [email, setEmail] = useState('');
//   const [coupon, setCoupon] = useState('');
//   const [validUntil, setValidUntil] = useState('');
//   const [search, setSearch] = useState('');
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) {
//       navigate("/login");
//     }
//   }, [navigate]);

//   useEffect(() => {
//     loadDiscounts();
//   }, []);

//   const loadDiscounts = async () => {
//     setLoading(true);
//     try {
//       // const res = await adminApi.get('/api/admin/getDiscounts');
//       // setDiscounts(res.data || []);
//       const data = await getDiscounts();
//       setDiscounts(data || []);
//     } catch (err) {
//       toast.error('Could not load discount list');
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleAssign = async (e) => {
//     e.preventDefault();
//     const trimmedEmail = email.trim().toLowerCase();
//     const trimmedCoupon = coupon.trim();

//     if (!trimmedEmail || !trimmedCoupon) {
//       toast.error('Email and coupon code are required');
//       return;
//     }

//     setActionLoading(true);
//     try {
//       // await adminApi.post('/api/admin/saveDiscounts', {
//       //   email: trimmedEmail,
//       //   couponCode: trimmedCoupon,
//       //   validUntil: validUntil || null,
//       // });
//       await assignDiscount({
//         email: trimmedEmail,
//         couponCode: trimmedCoupon,
//         validUntil: validUntil || null,
//       });
//       toast.success('Discount assigned');
//       setEmail('');
//       setCoupon('');
//       setValidUntil('');
//       loadDiscounts();
//     } catch (err) {
//       toast.error(err.response?.data?.message || 'Failed to assign');
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   const handleDelete = async (email) => {
//     if (!window.confirm(`Remove discount for ${email}?`)) return;
//     setActionLoading(true);
//     try {
//       // await adminApi.delete('/api/admin/deleteDiscounts', {
//       //   params: { email },
//       // });
//       await removeDiscount(email);
//       toast.success('Discount removed');
//       loadDiscounts();
//     } catch {
//       toast.error('Could not remove discount');
//     } finally {
//       setActionLoading(false);
//     }
//   };

//   const filteredDiscounts = discounts.filter(
//     (d) =>
//       d.email.toLowerCase().includes(search.toLowerCase()) ||
//       d.couponCode.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="space-y-8 pb-12 pt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//       {/* Header */}
//       <div className="flex flex-row items-center justify-between gap-4">
//         <div className="flex items-center gap-3">
//           <div className="p-2.5 bg-slate-100 text-slate-700 rounded-md">
//             <Tag className="w-6 h-6" />
//           </div>
//           <div>
//             <h1 className="text-2xl font-semibold text-slate-900">Discount Codes</h1>
//             <p className="text-sm text-slate-600 mt-0.5">
//               Assign and manage one-time or limited-use discount codes for users
//             </p>
//           </div>
//         </div>
//         <button
//           onClick={() => navigate("/admin")}
//           className="p-2 rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition">
//           <Home size={20} />
//         </button>
//       </div>

//       {/* Assign Form */}
//       <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
//         <div className="px-6 py-5 border-b border-slate-200">
//           <h2 className="text-lg font-semibold text-slate-900">Assign New Discount</h2>
//         </div>

//         <form onSubmit={handleAssign} className="p-6">
//           <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1.5">
//                 User Email
//               </label>
//               <div className="relative">
//                 <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
//                 <input
//                   type="email"
//                   value={email}
//                   onChange={(e) => setEmail(e.target.value)}
//                   placeholder="user@example.com"
//                   className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:border-slate-500 focus:ring-slate-500 disabled:bg-slate-50 disabled:text-slate-400 transition-colors"
//                   required
//                   disabled={actionLoading}
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1.5">
//                 Coupon Code Id
//               </label>
//               <div className="relative">
//                 <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
//                 <input
//                   type="text"
//                   value={coupon}
//                   onChange={(e) => setCoupon(e.target.value)}
//                   placeholder="WELCOME25 / INDIA50"
//                   className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:border-slate-500 focus:ring-slate-500 disabled:bg-slate-50 disabled:text-slate-400 transition-colors"
//                   required
//                   disabled={actionLoading}
//                 />
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-slate-700 mb-1.5">
//                 Valid Until (Optional)
//               </label>
//               <div className="relative">
//                 <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
//                 <input
//                   type="date"
//                   value={validUntil}
//                   onChange={(e) => setValidUntil(e.target.value)}
//                   className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:border-slate-500 focus:ring-slate-500 disabled:bg-slate-50 transition-colors"
//                   disabled={actionLoading}
//                 />
//               </div>
//             </div>

//             <div className="flex items-end">
//               <button
//                 type="submit"
//                 disabled={actionLoading}
//                 className={`w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium text-white transition ${
//                   actionLoading
//                     ? 'bg-slate-400 cursor-not-allowed'
//                     : 'bg-slate-800 hover:bg-slate-900'
//                 }`}
//               >
//                 {actionLoading && <Loader2 className="h-4 w-4 animate-spin" />}
//                 {actionLoading ? 'Assigning...' : 'Assign Discount'}
//               </button>
//             </div>
//           </div>
//         </form>
//       </div>

//       {/* Search + Table */}
//       <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
//         <div className="px-6 py-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//           <h2 className="text-lg font-semibold text-slate-900">Assigned Discounts</h2>

//           <div className="relative max-w-md w-full sm:w-80">
//             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
//             <input
//               type="text"
//               placeholder="Search email or code..."
//               value={search}
//               onChange={(e) => setSearch(e.target.value)}
//               className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-lg text-sm focus:border-slate-500 focus:ring-slate-500 transition-colors"
//             />
//             {search && (
//               <button
//                 onClick={() => setSearch('')}
//                 className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
//               >
//                 <X size={16} />
//               </button>
//             )}
//           </div>
//         </div>

//         {loading ? (
//           <div className="py-20 flex flex-col items-center justify-center text-slate-500">
//             <Loader2 className="h-10 w-10 animate-spin mb-4" />
//             <p className="text-sm">Loading discount assignments…</p>
//           </div>
//         ) : filteredDiscounts.length === 0 ? (
//           <div className="py-16 text-center text-slate-500 text-sm">
//             {search
//               ? 'No matching discount codes found'
//               : 'No discount codes have been assigned yet'}
//           </div>
//         ) : (
//           <div className="overflow-x-auto">
//             <table className="min-w-full divide-y divide-slate-200">
//               <thead className="bg-slate-50">
//                 <tr>
//                   <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">
//                     Email
//                   </th>
//                   <th className="px-6 py-3.5 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">
//                     Coupon
//                   </th>
//                   <th className="px-6 py-3.5 text-center text-xs font-semibold text-slate-600 uppercase tracking-wide">
//                     Status
//                   </th>
//                   <th className="px-6 py-3.5 text-center text-xs font-semibold text-slate-600 uppercase tracking-wide">
//                     Expires
//                   </th>
//                   <th className="px-6 py-3.5 text-right text-xs font-semibold text-slate-600 uppercase tracking-wide">
//                     Actions
//                   </th>
//                 </tr>
//               </thead>
//               <tbody className="divide-y divide-slate-200">
//                 {filteredDiscounts.map((d) => (
//                   <tr key={d.id || `${d.email}-${d.couponCode}`} className="hover:bg-slate-50/60">
//                     <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
//                       {d.email}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700 font-mono">
//                       {d.couponCode}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-center">
//                       <span
//                         className={`inline-flex px-2.5 py-0.5 text-xs font-medium rounded-full ${
//                           d.used
//                             ? 'bg-rose-100 text-rose-800'
//                             : 'bg-emerald-100 text-emerald-800'
//                         }`}
//                       >
//                         {d.used ? 'Used' : 'Active'}
//                       </span>
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-center text-sm text-slate-600">
//                       {d.validUntil
//                         ? new Date(d.validUntil).toLocaleDateString('en-IN', {
//                             day: 'numeric',
//                             month: 'short',
//                             year: 'numeric',
//                           })
//                         : '—'}
//                     </td>
//                     <td className="px-6 py-4 whitespace-nowrap text-right">
//                       <button
//                         onClick={() => handleDelete(d.email)}
//                         disabled={actionLoading}
//                         className={`text-rose-600 hover:text-rose-800 transition ${
//                           actionLoading ? 'opacity-40 cursor-not-allowed' : ''
//                         }`}
//                         title="Remove discount"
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
  Trash2,
  Search,
  Mail,
  Tag,
  Loader2,
  Calendar,
  X,
  CheckCircle2,
  TicketCheck,
  Plus,
} from 'lucide-react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import {
  getDiscounts,
  assignDiscount,
  removeDiscount,
} from '../../../services/adminApi';
import { useAdminLayout } from '../dashboard/AdminLayout';

export default function DiscountManager() {
  const [discounts, setDiscounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [coupon, setCoupon] = useState('');
  const [validUntil, setValidUntil] = useState('');
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const { setPageTitle } = useAdminLayout();

  useEffect(() => {
    setPageTitle('User Discounts');
    return () => setPageTitle(null);
  }, [setPageTitle]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login-admin');
    }
  }, [navigate]);

  useEffect(() => {
    loadDiscounts();
  }, []);

  const loadDiscounts = async () => {
    setLoading(true);
    try {
      const data = await getDiscounts();
      setDiscounts(data || []);
    } catch (err) {
      toast.error('Could not load discount list');
    } finally {
      setLoading(false);
    }
  };

  const handleAssign = async (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim().toLowerCase();
    const trimmedCoupon = coupon.trim();

    if (!trimmedEmail || !trimmedCoupon) {
      toast.error('Email and coupon code are required');
      return;
    }

    setActionLoading(true);
    try {
      await assignDiscount({
        email: trimmedEmail,
        couponCode: trimmedCoupon,
        validUntil: validUntil || null,
      });
      toast.success('Discount assigned');
      setEmail('');
      setCoupon('');
      setValidUntil('');
      loadDiscounts();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to assign');
    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async (targetEmail) => {
    if (!window.confirm(`Remove discount for ${targetEmail}?`)) return;
    setActionLoading(true);
    try {
      await removeDiscount(targetEmail);
      toast.success('Discount removed');
      loadDiscounts();
    } catch {
      toast.error('Could not remove discount');
    } finally {
      setActionLoading(false);
    }
  };

  const filteredDiscounts = discounts.filter(
    (d) =>
      d.email.toLowerCase().includes(search.toLowerCase()) ||
      d.couponCode.toLowerCase().includes(search.toLowerCase())
  );

  const activeCount = discounts.filter((d) => !d.used).length;
  const usedCount = discounts.filter((d) => d.used).length;

  return (
    <div className="space-y-6">
      {/* Live Summary KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Total Assignments</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {discounts.length}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <Tag size={20} />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Active Codes</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {activeCount}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 size={20} />
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">Redeemed / Used</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900 tabular-nums">
              {usedCount}
            </p>
          </div>
          <div className="w-10 h-10 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center">
            <TicketCheck size={20} />
          </div>
        </div>
      </div>

      {/* Assign New Discount Form */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 bg-slate-50/70">
          <h2 className="text-base sm:text-lg font-semibold text-slate-900">
            Assign New Discount
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Assign a Stripe coupon code to a specific customer email with an optional expiration date
          </p>
        </div>

        <form onSubmit={handleAssign} className="p-5 sm:p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                User Email <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="user@example.com"
                  className="block w-full pl-9 pr-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none disabled:bg-slate-50 disabled:text-slate-400 transition"
                  required
                  disabled={actionLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Coupon Code ID <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="WELCOME25 / INDIA50"
                  className="block w-full pl-9 pr-3.5 py-2 border border-slate-300 rounded-lg text-sm font-mono focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none disabled:bg-slate-50 disabled:text-slate-400 transition"
                  required
                  disabled={actionLoading}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1.5">
                Valid Until (Optional)
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                <input
                  type="date"
                  value={validUntil}
                  onChange={(e) => setValidUntil(e.target.value)}
                  className="block w-full pl-9 pr-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none disabled:bg-slate-50 transition"
                  disabled={actionLoading}
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={actionLoading}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition-colors shadow-2xs cursor-pointer ${
                  actionLoading
                    ? 'bg-slate-400 cursor-not-allowed'
                    : 'bg-indigo-600 hover:bg-indigo-700'
                }`}
              >
                {actionLoading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Plus className="h-4 w-4" />
                )}
                {actionLoading ? 'Assigning...' : 'Assign Discount'}
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Assigned Discounts Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-semibold text-slate-900">
              Assigned Discounts{' '}
              <span className="ml-1.5 px-2 py-0.5 text-xs font-medium rounded-full bg-slate-100 text-slate-700 tabular-nums">
                {filteredDiscounts.length}
              </span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              One-time or limited-use coupon assignments across customer emails
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              placeholder="Search email or code..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-8 py-2 border border-slate-300 rounded-lg text-sm focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/15 outline-none transition"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X size={15} />
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="py-16 flex flex-col items-center justify-center text-slate-500">
            <Loader2 className="h-8 w-8 text-indigo-600 animate-spin mb-2.5" />
            <p className="text-sm font-medium">Loading discount assignments…</p>
          </div>
        ) : filteredDiscounts.length === 0 ? (
          <div className="py-14 text-center text-slate-500 text-sm">
            {search
              ? 'No matching discount codes found'
              : 'No discount codes have been assigned yet'}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50/90">
                <tr>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Coupon
                  </th>
                  <th className="px-5 py-3.5 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-5 py-3.5 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Expires
                  </th>
                  <th className="px-5 py-3.5 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {filteredDiscounts.map((d) => (
                  <tr
                    key={d.id || `${d.email}-${d.couponCode}`}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-5 py-3.5 whitespace-nowrap text-sm font-medium text-slate-900">
                      {d.email}
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-sm">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-800 border border-slate-200/80 font-mono text-xs font-medium">
                        {d.couponCode}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-center">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-medium rounded-full border ${
                          d.used
                            ? 'bg-rose-50 text-rose-700 border-rose-200/70'
                            : 'bg-emerald-50 text-emerald-700 border-emerald-200/70'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            d.used ? 'bg-rose-500' : 'bg-emerald-500'
                          }`}
                        />
                        {d.used ? 'Used' : 'Active'}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-center text-xs sm:text-sm text-slate-600 tabular-nums">
                      {d.validUntil
                        ? new Date(d.validUntil).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          })
                        : '—'}
                    </td>
                    <td className="px-5 py-3.5 whitespace-nowrap text-right">
                      <button
                        type="button"
                        onClick={() => handleDelete(d.email)}
                        disabled={actionLoading}
                        aria-label={`Remove discount for ${d.email}`}
                        className={`p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer ${
                          actionLoading ? 'opacity-40 cursor-not-allowed' : ''
                        }`}
                        title="Remove discount"
                      >
                        <Trash2 size={16} />
                      </button>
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