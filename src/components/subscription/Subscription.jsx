// import { useState, useEffect } from 'react';
// import { useLocation as useRouterLocation } from 'react-router-dom';
// import SubscriptionCard from './SubscriptionCard';
// import { User, Star, AlertCircle, Check, Trash2, ArrowRight } from 'lucide-react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { RefreshCw } from 'lucide-react';
// import { toast } from 'react-toastify';
// import { useLocation } from '../../contexts/LocationContext';
// import { useTranslation } from 'react-i18next';
// import FeatureDetailsModal from '../Modal/FeatureDetailsModal';
// import LanguageSelector from './LanguageSelector';
// import CountrySelector from './CountrySelector';
// import PricingPlans from './PricingPlans';

// const Subscription = ({ defaultApp = '' }) => {
//   const { t } = useTranslation();
//   const routerLocation = useRouterLocation();
//   const queryParams = new URLSearchParams(routerLocation.search);
//   const appFromQuery = queryParams.get('app');
//   const API_URL = import.meta.env.VITE_API_BASE_URL;
//   const { countryCode } = useLocation();

//   // State Management (Unchanged Logic)
//   const [billingCycle, setBillingCycle] = useState('month');
//   const [selectedTypes, setSelectedTypes] = useState([]);
//   const [pricingData, setPricingData] = useState([]);
//   const [availableTypes, setAvailableTypes] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [selectedTierForModal, setSelectedTierForModal] = useState(null);

//   // API Utilities (Unchanged Logic)
//   const fetchWithBackoff = async (url, options, retries = 3, delay = 1000) => {
//     for (let i = 0; i < retries; i++) {
//       try {
//         const response = await fetch(url, {
//           ...options,
//           headers: { 
//             'Content-Type': 'application/json',
//             'X-User-Location': countryCode,
//           },
//         });
//         if (response.status === 429) {
//           const retryAfter = response.headers.get('Retry-After') || delay * Math.pow(2, i);
//           await new Promise(resolve => setTimeout(resolve, retryAfter * 1000));
//           continue;
//         }
//         if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
//         return response;
//       } catch (err) {
//         if (i === retries - 1) throw err;
//         await new Promise(resolve => setTimeout(resolve, delay * Math.pow(2, i)));
//       }
//     }
//   };

//   useEffect(() => {
//     const fetchApplications = async () => {
//       setLoading(true);
//       try {
//         const response = await fetchWithBackoff(`${API_URL}/api/subscription/allApplications`, { method: 'GET' });
//         const data = await response.json();
//         setAvailableTypes(data.map(app => app.name.toLowerCase()));
//       } catch (err) {
//         setError('Failed to fetch applications.');
//         toast.error(`Error: ${err.message}`);
//       } finally { setLoading(false); }
//     };
//     fetchApplications();
//   }, []);

//   useEffect(() => {
//     const fetchPlans = async () => {
//       setLoading(true);
//       try {
//         const response = await fetchWithBackoff(`${API_URL}/api/subscription/allPlans`, { method: 'GET' });
//         let data = await response.json();
//         setPricingData(data.filter(plan => plan.countryCode === countryCode));
//       } catch (err) {
//         setError('Failed to fetch plans.');
//         toast.error('Error fetching plans.');
//       } finally { setLoading(false); }
//     };
//     fetchPlans();
//   }, [countryCode]);

//   useEffect(() => {
//     if (appFromQuery && selectedTypes.length === 0 && availableTypes.length > 0) {
//       const mappedType = appFromQuery.toLowerCase();
//       if (availableTypes.includes(mappedType)) setSelectedTypes([mappedType]);
//     } else if (!appFromQuery && defaultApp && selectedTypes.length === 0 && availableTypes.length > 0) {
//       const mappedDefault = defaultApp.toLowerCase();
//       if (availableTypes.includes(mappedDefault)) setSelectedTypes([mappedDefault]);
//     }
//   }, [appFromQuery, defaultApp, availableTypes, selectedTypes.length]);

//   const handleCheckboxChange = (type) => {
//     setSelectedTypes(prev => prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]);
//   };

//   // Pricing Logic (Preserved)
//   const mergedPricing = {
//     Basic: { month: {}, quarter: {}, year: {}, discount: {}, planIds: {} },
//     Pro: { month: {}, quarter: {}, year: {}, discount: {}, planIds: {} },
//     Enterprise: { month: {}, quarter: {}, year: {}, discount: {}, planIds: {} },
//   };

//   ['Basic', 'Pro', 'Enterprise'].forEach(tier => {
//     const intervalMap = { monthly: 'month', quarterly: 'quarter', yearly: 'year' };
//     pricingData.forEach(plan => {
//       const selectedTypesLower = selectedTypes.map(type => type.toLowerCase());
//       const applicationNamesLower = plan.applicationNames.map(name => name.toLowerCase());
//       const isExactMatch = selectedTypesLower.length === applicationNamesLower.length &&
//         selectedTypesLower.every(type => applicationNamesLower.includes(type)) &&
//         selectedTypesLower.length > 0;

//       if (plan.planName.toLowerCase() === tier.toLowerCase() && isExactMatch) {
//         const interval = intervalMap[plan.interval.toLowerCase()];
//         if (interval) {
//           mergedPricing[tier][interval] = { price: plan.discountedPrice || 0, formatted: plan.formattedPrice || '0.00' };
//           mergedPricing[tier].discount[interval] = plan.discountPercent || 0;
//           mergedPricing[tier].planIds[interval] = plan.planId;
//         }
//       }
//     });
//   });

//   const planHighlights = {
//     Basic: t('subscription.planHighlights.Basic', { returnObjects: true }),
//     Pro: t('subscription.planHighlights.Pro', { returnObjects: true }),
//     Enterprise: t('subscription.planHighlights.Enterprise', { returnObjects: true }),
//   };

//   const plans = ['Basic', 'Pro', 'Enterprise'].map(tier => ({
//     title: tier,
//     price: {
//       month: mergedPricing[tier].month?.formatted || '0.00',
//       quarter: mergedPricing[tier].quarter?.formatted || '0.00',
//       year: mergedPricing[tier].year?.formatted || '0.00',
//     },
//     discountPercent: mergedPricing[tier].discount,
//     planIds: mergedPricing[tier].planIds,
//     features: planHighlights[tier] || [],
//     buttonText: `${t('subscription.add')} ${tier}`,
//     color: tier === 'Basic' ? 'bg-purple-500' : tier === 'Pro' ? 'bg-gradient-to-r from-orange-400 to-yellow-400' : 'bg-blue-600',
//     // icon: User,
//   }));

//   const planDetails = {
//     Basic: t('subscription.planDetails.Basic', { returnObjects: true }),
//     Pro: t('subscription.planDetails.Pro', { returnObjects: true }),
//     Enterprise: t('subscription.planDetails.Enterprise', { returnObjects: true }),
//   };

//   // if (loading || availableTypes.length === 0) {
//   //   return (
//   //     <div className="min-h-screen flex items-center justify-center bg-white">
//   //       <div className="text-center">
//   //         <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1, ease: "linear" }}>
//   //           <RefreshCw className="w-10 h-10 text-violet-600 mx-auto mb-4" />
//   //         </motion.div>
//   //         <p className="text-slate-500 font-medium tracking-wide uppercase text-xs">{t('subscription.fetchingBestDeals')}</p>
//   //       </div>
//   //     </div>
//   //   );
//   // }

//   if (loading || availableTypes.length === 0) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6" role="alert" aria-live="polite">
//         <motion.div
//           initial={{ opacity: 0, y: 10 }} 
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//           className="p-10 max-w-md w-full text-center rounded shadow-indigo-100/50" 
//         >
//           <div className="mx-auto mb-6 relative w-16 h-16">
            
//             <div className="w-8 h-8 rounded-full bg-violet-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
//             <motion.div
//               animate={{ 
//                 scale: [0.8, 1.4],
//                 opacity: [0.7, 0],
//               }}
//               transition={{ 
//                 duration: 1.5, 
//                 repeat: Infinity, 
//                 ease: "easeOut",
//               }}
//               className="w-full h-full rounded-full border-4 border-violet-500 absolute top-0 left-0"
//             />
//           </div>

//           <p className="text-lg font-medium text-slate-600 uppercase tracking-tight">{t('subscription.fetchingBestDeals')}</p>
//           <p className="text-slate-500 mt-2 text-base">{t('subscription.loadingSubscriptionPlans')}</p>
//         </motion.div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50 px-6" role="alert" aria-live="assertive">
//         <motion.div
//           initial={{ opacity: 0, scale: 0.95 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 0.5 }}
//           className="p-10 max-w-md w-full text-center"
//         >
//           <AlertCircle className="w-12 h-12 text-red-600 mx-auto mb-6" />
//           <p className="text-2xl font-bold text-red-600 mb-2">{t('subscription.connectionError')}</p>
//           <p className="text-gray-600 mb-6">{error}</p>
//           <button
//             onClick={() => window.location.reload()}
//             className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-2 rounded hover:bg-indigo-700 transition-all duration-200 font-medium shadow-md"
//             aria-label="Retry loading plans"
//           >
//             <RefreshCw className="w-5 h-5" />
//             {t('subscription.reloadPage')}
//           </button>
//         </motion.div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#FDFDFF] text-slate-900 font-sans">
//       {/* HEADER SECTION */}
//       <header className="fixed top-0 left-0 right-0 z-50 h-14 bg-white/95 backdrop-blur-xs border-b border-slate-200/90 shadow-2xs">
//         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
//           <a
//             href="https://www.ifaceh.com/"
//             target="_blank"
//             rel="noopener noreferrer"
//             className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md"
//           >
//             <span className="font-bold text-lg sm:text-xl tracking-tight text-slate-900 group-hover:text-slate-800 transition-colors">
//               Interface <span className="text-indigo-600">Hub</span>
//             </span>
//           </a>
//           <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
//             <CountrySelector />
//             <LanguageSelector />
//           </div>
//         </div>
//       </header>

//       <main className="max-w-8xl mx-auto px-4 py-12 pt-20 sm:pt-24">
//         {/* HERO TITLE */}
//         <div className="text-center mb-16">
//           <motion.h1 
//             initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
//             className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight"
//           >
//             {t('subscription.flexiblePricingZeroHassle')}
//           </motion.h1>
//           <p className="text-slate-500 text-sm max-w-2xl mx-auto">
//             {t('subscription.scaleYourBusiness')}
//           </p>
//         </div>

//         {/* BILLING TOGGLE */}
//         <div className="flex justify-center mb-16">
//           <div className="bg-slate-100/80 p-1.5 rounded-xl flex items-center gap-1 border border-slate-200 shadow-inner">
//             {['month', 'quarter', 'year'].map(cycle => (
//               <button
//                 key={cycle}
//                 onClick={() => setBillingCycle(cycle)}
//                 className={`px-8 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 ${
//                   billingCycle === cycle 
//                     ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200' 
//                     : 'text-slate-500 hover:text-slate-700'
//                 }`}
//               >
//                 {t(`subscription.${cycle}`)}
//               </button>
//             ))}
//           </div>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
//           {/* SIDEBAR: APPLICATION SELECTOR */}
//           <aside className="lg:col-span-3">
//             <div className="bg-white rounded-xl p-8 border border-slate-100 shadow-sm sticky top-28">
//               <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">
//                 {t('subscription.selectApplications')}
//               </h3>
//               <div className="space-y-2">
//                 {availableTypes.map(type => (
//                   <button
//                     key={type}
//                     onClick={() => handleCheckboxChange(type)}
//                     className={`w-full flex items-center justify-between p-3 rounded-lg border-2 transition-all duration-200 group ${
//                       selectedTypes.includes(type) 
//                         ? 'border-violet-600 bg-violet-50/30' 
//                         : 'border-slate-50 bg-slate-50/50 hover:border-slate-200'
//                     }`}
//                   >
//                     <span className={`capitalize font-semibold text-sm ${selectedTypes.includes(type) ? 'text-violet-700' : 'text-slate-600'}`}>
//                       {type}
//                     </span>
//                     <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
//                       selectedTypes.includes(type) ? 'bg-violet-600 border-violet-600' : 'border-slate-300'
//                     }`}>
//                       {selectedTypes.includes(type) && <Check className="w-3 h-3 text-white stroke-[4px]" />}
//                     </div>
//                   </button>
//                 ))}
//               </div>
              
//               {selectedTypes.length > 0 && (
//                 <button
//                   onClick={() => setSelectedTypes([])}
//                   className="w-full mt-6 flex items-center justify-center gap-2 text-xs font-bold text-rose-500 hover:text-rose-600 p-2 rounded-lg hover:bg-rose-50 transition-colors"
//                 >
//                   <Trash2 className="w-3.5 h-3.5" />
//                   {t('subscription.clearSelection')}
//                 </button>
//               )}
//             </div>
//           </aside>

//           {/* MAIN CONTENT: PRICING CARDS */}
//           <div className="lg:col-span-9">
//             <AnimatePresence mode="wait">
//               {selectedTypes.length > 0 ? (
//                 <motion.div 
//                   key={selectedTypes.join('-') + billingCycle}
//                   initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}
//                   className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-4"
//                 >
//                   {plans.map((plan, index) => (
//                     <SubscriptionCard
//                       key={index}
//                       {...plan}
//                       billingCycle={billingCycle}
//                       selectedTypes={selectedTypes}
//                       onShowMore={() => setSelectedTierForModal(plan.title)}
//                     />
//                   ))}
//                 </motion.div>
//               ) : (
//                 <motion.div 
//                   initial={{ opacity: 0 }} animate={{ opacity: 1 }}
//                   className="h-full min-h-[400px] flex flex-col items-center justify-center bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-[1rem]"
//                 >
//                   <div className="bg-white p-6 rounded-full shadow-sm mb-6">
//                     <ArrowRight className="w-8 h-8 text-violet-500 animate-pulse" />
//                   </div>
//                   <h4 className="text-xl font-bold text-slate-800 mb-2">{t('subscription.buildYourPlan')}</h4>
//                   <p className="text-slate-500 max-w-xs text-center leading-relaxed">
//                     {t('subscription.chooseApplicationsSidebar')}
//                   </p>
//                 </motion.div>
//               )}
//             </AnimatePresence>
//           </div>
//         </div>
//       </main>

//       <div className="max-w-7xl mx-auto px-6 pb-24">
//         <PricingPlans />
//       </div>

//       <FeatureDetailsModal
//         isOpen={!!selectedTierForModal}
//         onClose={() => setSelectedTierForModal(null)}
//         tier={selectedTierForModal || ''}
//         content={planDetails[selectedTierForModal] || []}
//       />
//     </div>
//   );
// };

// export default Subscription;










import { useState, useEffect } from 'react';
import { useLocation as useRouterLocation } from 'react-router-dom';
import SubscriptionCard from './SubscriptionCard';
import { Sparkles, AlertCircle, Check, Trash2, ArrowRight, RefreshCw, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'react-toastify';
import { useLocation } from '../../contexts/LocationContext';
import { useTranslation } from 'react-i18next';
import FeatureDetailsModal from '../Modal/FeatureDetailsModal';
import LanguageSelector from './LanguageSelector';
import CountrySelector from './CountrySelector';
import PricingPlans from './PricingPlans';

const Subscription = ({ defaultApp = '' }) => {
  const { t } = useTranslation();
  const routerLocation = useRouterLocation();
  const queryParams = new URLSearchParams(routerLocation.search);
  const appFromQuery = queryParams.get('app');
  const API_URL = import.meta.env.VITE_API_BASE_URL;
  const { countryCode } = useLocation();

  // State Management (Unchanged Logic)
  const [billingCycle, setBillingCycle] = useState('month');
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [pricingData, setPricingData] = useState([]);
  const [availableTypes, setAvailableTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTierForModal, setSelectedTierForModal] = useState(null);
  const [trialDays, setTrialDays] = useState(0);
  const [isPromoVisible, setIsPromoVisible] = useState(true);

  // API Utilities (Unchanged Logic)
  const fetchWithBackoff = async (url, options, retries = 3, delay = 1000) => {
    for (let i = 0; i < retries; i++) {
      try {
        const response = await fetch(url, {
          ...options,
          headers: {
            'Content-Type': 'application/json',
            'X-User-Location': countryCode,
          },
        });
        if (response.status === 429) {
          const retryAfter = response.headers.get('Retry-After') || delay * Math.pow(2, i);
          await new Promise((resolve) => setTimeout(resolve, retryAfter * 1000));
          continue;
        }
        if (!response.ok) throw new Error(`HTTP error! Status: ${response.status}`);
        return response;
      } catch (err) {
        if (i === retries - 1) throw err;
        await new Promise((resolve) => setTimeout(resolve, delay * Math.pow(2, i)));
      }
    }
  };

  useEffect(() => {
    const fetchApplications = async () => {
      setLoading(true);
      try {
        const response = await fetchWithBackoff(`${API_URL}/api/subscription/allApplications`, {
          method: 'GET',
        });
        const data = await response.json();
        setAvailableTypes(data.map((app) => app.name.toLowerCase()));
      } catch (err) {
        setError('Failed to fetch applications.');
        toast.error(`Error: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, [API_URL, countryCode]);

  useEffect(() => {
    const fetchPlans = async () => {
      setLoading(true);
      try {
        const response = await fetchWithBackoff(`${API_URL}/api/subscription/allPlans`, {
          method: 'GET',
        });
        const data = await response.json();
        setPricingData(data.filter((plan) => plan.countryCode === countryCode));
      } catch (err) {
        setError('Failed to fetch plans.');
        toast.error('Error fetching plans.');
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, [API_URL, countryCode]);

  useEffect(() => {
    if (appFromQuery && selectedTypes.length === 0 && availableTypes.length > 0) {
      const mappedType = appFromQuery.toLowerCase();
      if (availableTypes.includes(mappedType)) setSelectedTypes([mappedType]);
    } else if (
      !appFromQuery &&
      defaultApp &&
      selectedTypes.length === 0 &&
      availableTypes.length > 0
    ) {
      const mappedDefault = defaultApp.toLowerCase();
      if (availableTypes.includes(mappedDefault)) setSelectedTypes([mappedDefault]);
    }
  }, [appFromQuery, defaultApp, availableTypes, selectedTypes.length]);

  // Fetch global free trial days from admin settings
  useEffect(() => {
    const fetchTrialDays = async () => {
      try {
        const response = await fetch(
          `${API_URL}/api/subscription/promotion/subscription.trial-days`,
          {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
            },
          }
        );

        if (!response.ok) {
          throw new Error('Failed to fetch trial days');
        }

        const data = await response.json();
        const days = Number(data.value);

        setTrialDays(Number.isFinite(days) && days > 0 ? Math.floor(days) : 0);
      } catch (err) {
        console.error('Error fetching trial days:', err);
        setTrialDays(0);
      }
    };

    fetchTrialDays();
  }, [API_URL]);

  const handleCheckboxChange = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  // Pricing Logic (Preserved)
  const mergedPricing = {
    Basic: { month: {}, quarter: {}, year: {}, discount: {}, planIds: {} },
    Pro: { month: {}, quarter: {}, year: {}, discount: {}, planIds: {} },
    Enterprise: { month: {}, quarter: {}, year: {}, discount: {}, planIds: {} },
  };

  ['Basic', 'Pro', 'Enterprise'].forEach((tier) => {
    const intervalMap = { monthly: 'month', quarterly: 'quarter', yearly: 'year' };
    pricingData.forEach((plan) => {
      const selectedTypesLower = selectedTypes.map((type) => type.toLowerCase());
      const applicationNamesLower = plan.applicationNames.map((name) => name.toLowerCase());
      const isExactMatch =
        selectedTypesLower.length === applicationNamesLower.length &&
        selectedTypesLower.every((type) => applicationNamesLower.includes(type)) &&
        selectedTypesLower.length > 0;

      if (plan.planName.toLowerCase() === tier.toLowerCase() && isExactMatch) {
        const interval = intervalMap[plan.interval.toLowerCase()];
        if (interval) {
          mergedPricing[tier][interval] = {
            price: plan.discountedPrice || 0,
            formatted: plan.formattedPrice || '0.00',
          };
          mergedPricing[tier].discount[interval] = plan.discountPercent || 0;
          mergedPricing[tier].planIds[interval] = plan.planId;
        }
      }
    });
  });

  const planHighlights = {
    Basic: t('subscription.planHighlights.Basic', { returnObjects: true }),
    Pro: t('subscription.planHighlights.Pro', { returnObjects: true }),
    Enterprise: t('subscription.planHighlights.Enterprise', { returnObjects: true }),
  };

  const plans = ['Basic', 'Pro', 'Enterprise'].map((tier) => ({
    title: tier,
    price: {
      month: mergedPricing[tier].month?.formatted || '0.00',
      quarter: mergedPricing[tier].quarter?.formatted || '0.00',
      year: mergedPricing[tier].year?.formatted || '0.00',
    },
    discountPercent: mergedPricing[tier].discount,
    planIds: mergedPricing[tier].planIds,
    features: planHighlights[tier] || [],
    buttonText: `${t('subscription.add')} ${tier}`,
    color:
      tier === 'Basic'
        ? 'bg-purple-500'
        : tier === 'Pro'
        ? 'bg-gradient-to-r from-orange-400 to-yellow-400'
        : 'bg-blue-600',
  }));

  const planDetails = {
    Basic: t('subscription.planDetails.Basic', { returnObjects: true }),
    Pro: t('subscription.planDetails.Pro', { returnObjects: true }),
    Enterprise: t('subscription.planDetails.Enterprise', { returnObjects: true }),
  };

  if (loading || availableTypes.length === 0) {
    return (
      <div
        className="min-h-screen flex items-center justify-center bg-slate-50 px-6"
        role="alert"
        aria-live="polite"
      >
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="p-10 max-w-md w-full text-center rounded-xl bg-white border border-slate-200 shadow-2xs"
        >
          <div className="mx-auto mb-6 relative w-16 h-16">
            <div className="w-8 h-8 rounded-full bg-indigo-600 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <motion.div
              animate={{
                scale: [0.8, 1.4],
                opacity: [0.7, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeOut',
              }}
              className="w-full h-full rounded-full border-4 border-indigo-500 absolute top-0 left-0"
            />
          </div>

          <p className="text-lg font-medium text-slate-700 uppercase tracking-tight">
            {t('subscription.fetchingBestDeals')}
          </p>
          <p className="text-slate-500 mt-2 text-base">
            {t('subscription.loadingSubscriptionPlans')}
          </p>
        </motion.div>
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="min-h-screen flex items-center justify-center bg-slate-50 px-6"
        role="alert"
        aria-live="assertive"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="p-10 max-w-md w-full text-center rounded-xl bg-white border border-slate-200 shadow-2xs"
        >
          <AlertCircle className="w-12 h-12 text-rose-600 mx-auto mb-6" />
          <p className="text-2xl font-bold text-rose-600 mb-2">
            {t('subscription.connectionError')}
          </p>
          <p className="text-slate-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 bg-indigo-600 text-white px-6 py-2.5 rounded-lg hover:bg-indigo-700 transition-all duration-200 font-medium shadow-2xs cursor-pointer"
            aria-label="Retry loading plans"
          >
            <RefreshCw className="w-5 h-5" />
            {t('subscription.reloadPage')}
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFDFF] text-slate-900 font-sans">
      {/* HEADER SECTION */}
      <header className="fixed top-0 left-0 right-0 z-50 h-14 bg-white/95 backdrop-blur-xs border-b border-slate-200/90 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-4">
          <a
            href="https://www.ifaceh.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 rounded-md"
          >
            <span className="font-bold text-lg sm:text-xl tracking-tight text-slate-900 group-hover:text-slate-800 transition-colors">
              Interface <span className="text-indigo-600">Hub</span>
            </span>
          </a>
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <CountrySelector />
            <LanguageSelector />
          </div>
        </div>
      </header>

      {/* TOP-RIGHT DISMISSIBLE FREE TRIAL PROMOTION CARD */}
      <AnimatePresence>
        {trialDays > 0 && isPromoVisible && (
          <motion.aside
            initial={{ opacity: 0, y: -10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            aria-label="Free trial promotion"
            className="fixed top-18 right-3 sm:right-6 z-40 w-[calc(100vw-1.5rem)] max-w-xs sm:max-w-sm rounded-xl bg-white border border-indigo-200/90 shadow-lg p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider bg-indigo-600 text-white">
                    {trialDays}-Day Free Trial
                  </span>
                  <h2 className="text-sm font-semibold text-slate-900 mt-1 leading-snug">
                    Try any plan free for {trialDays} days
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsPromoVisible(false)}
                aria-label="Dismiss trial promotion"
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
              Explore full subscription tools and compare billing cycles before your first charge. Cancel anytime before day {trialDays}.
            </p>
          </motion.aside>
        )}
      </AnimatePresence>

      <main className="max-w-8xl mx-auto px-4 py-12 pt-20 sm:pt-24">
        {/* HERO TITLE */}
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight"
          >
            {t('subscription.flexiblePricingZeroHassle')}
          </motion.h1>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto">
            {t('subscription.scaleYourBusiness')}
          </p>
        </div>

        {/* BILLING TOGGLE */}
        <div className="flex justify-center mb-14">
          <div className="bg-slate-100/80 p-1.5 rounded-xl flex items-center gap-1 border border-slate-200 shadow-inner">
            {['month', 'quarter', 'year'].map((cycle) => (
              <button
                key={cycle}
                onClick={() => setBillingCycle(cycle)}
                className={`px-8 py-2.5 rounded-lg text-sm font-bold transition-all duration-200 cursor-pointer ${
                  billingCycle === cycle
                    ? 'bg-white text-slate-900 shadow-sm ring-1 ring-slate-200'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                {t(`subscription.${cycle}`)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* SIDEBAR: APPLICATION SELECTOR */}
          <aside className="lg:col-span-3">
            <div className="bg-white rounded-xl p-8 border border-slate-100 shadow-sm sticky top-24">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">
                {t('subscription.selectApplications')}
              </h3>
              <div className="space-y-2">
                {availableTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => handleCheckboxChange(type)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg border-2 transition-all duration-200 group cursor-pointer ${
                      selectedTypes.includes(type)
                        ? 'border-indigo-600 bg-indigo-50/40'
                        : 'border-slate-50 bg-slate-50/50 hover:border-slate-200'
                    }`}
                  >
                    <span
                      className={`capitalize font-semibold text-sm ${
                        selectedTypes.includes(type) ? 'text-indigo-700' : 'text-slate-600'
                      }`}
                    >
                      {type}
                    </span>
                    <div
                      className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                        selectedTypes.includes(type)
                          ? 'bg-indigo-600 border-indigo-600'
                          : 'border-slate-300'
                      }`}
                    >
                      {selectedTypes.includes(type) && (
                        <Check className="w-3 h-3 text-white stroke-[4px]" />
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {selectedTypes.length > 0 && (
                <button
                  onClick={() => setSelectedTypes([])}
                  className="w-full mt-6 flex items-center justify-center gap-2 text-xs font-bold text-rose-500 hover:text-rose-600 p-2 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  {t('subscription.clearSelection')}
                </button>
              )}
            </div>
          </aside>

          {/* MAIN CONTENT: PRICING CARDS */}
          <div className="lg:col-span-9">
            <AnimatePresence mode="wait">
              {selectedTypes.length > 0 ? (
                <motion.div
                  key={selectedTypes.join('-') + billingCycle}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-4"
                >
                  {plans.map((plan, index) => (
                    <SubscriptionCard
                      key={index}
                      {...plan}
                      billingCycle={billingCycle}
                      selectedTypes={selectedTypes}
                      onShowMore={() => setSelectedTierForModal(plan.title)}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="h-full min-h-[400px] flex flex-col items-center justify-center bg-slate-50/50 border-2 border-dashed border-slate-200 rounded-[1rem]"
                >
                  <div className="bg-white p-6 rounded-full shadow-sm mb-6">
                    <ArrowRight className="w-8 h-8 text-indigo-500 animate-pulse" />
                  </div>
                  <h4 className="text-xl font-bold text-slate-800 mb-2">
                    {t('subscription.buildYourPlan')}
                  </h4>
                  <p className="text-slate-500 max-w-xs text-center leading-relaxed">
                    {t('subscription.chooseApplicationsSidebar')}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        <PricingPlans />
      </div>

      <FeatureDetailsModal
        isOpen={!!selectedTierForModal}
        onClose={() => setSelectedTierForModal(null)}
        tier={selectedTierForModal || ''}
        content={planDetails[selectedTierForModal] || []}
      />
    </div>
  );
};

export default Subscription;