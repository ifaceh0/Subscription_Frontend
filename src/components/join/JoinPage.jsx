import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { motion, MotionConfig } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Layers,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Store,
  TicketPercent,
  Users,
} from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE_URL;

const APP_CONFIGS = {
  LOYALTY: {
    icon: Award,
    defaultTitle: 'Loyalty Program',
    description: 'Earn rewards and enjoy exclusive benefits with every purchase.',
    cta: 'Explore Loyalty',
    badge: 'Rewards',
    accent: {
      cardHover:
        'hover:border-indigo-300/90 hover:shadow-xl hover:shadow-indigo-500/10 focus-visible:ring-indigo-500',
      iconWrap:
        'bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100 group-hover:bg-indigo-600 group-hover:text-white group-hover:ring-indigo-600',
      badge: 'bg-indigo-50/90 text-indigo-700 ring-1 ring-indigo-200/70',
      ctaText: 'text-indigo-600 group-hover:text-indigo-700',
    },
  },
  REFERRAL: {
    icon: Users,
    defaultTitle: 'Referral Program',
    description: 'Invite friends and get rewarded when they join and participate.',
    cta: 'Start Referring',
    badge: 'Referrals',
    accent: {
      cardHover:
        'hover:border-violet-300/90 hover:shadow-xl hover:shadow-violet-500/10 focus-visible:ring-violet-500',
      iconWrap:
        'bg-violet-50 text-violet-600 ring-1 ring-violet-100 group-hover:bg-violet-600 group-hover:text-white group-hover:ring-violet-600',
      badge: 'bg-violet-50/90 text-violet-700 ring-1 ring-violet-200/70',
      ctaText: 'text-violet-600 group-hover:text-violet-700',
    },
  },
  COUPON: {
    icon: TicketPercent,
    defaultTitle: 'Coupon Offers',
    description: 'Discover exclusive coupons and save more on your purchases.',
    cta: 'Explore Coupon',
    badge: 'Coupons',
    accent: {
      cardHover:
        'hover:border-emerald-300/90 hover:shadow-xl hover:shadow-emerald-500/10 focus-visible:ring-emerald-500',
      iconWrap:
        'bg-emerald-50 text-emerald-600 ring-1 ring-emerald-100 group-hover:bg-emerald-600 group-hover:text-white group-hover:ring-emerald-600',
      badge: 'bg-emerald-50/90 text-emerald-700 ring-1 ring-emerald-200/70',
      ctaText: 'text-emerald-600 group-hover:text-emerald-700',
    },
  },
};

const FALLBACK_APP_CONFIG = {
  icon: Layers,
  defaultTitle: 'Connected Experience',
  description: 'Join this shop experience to access available member perks and updates.',
  cta: 'Continue',
  badge: 'Experience',
  accent: {
    cardHover:
      'hover:border-blue-300/90 hover:shadow-xl hover:shadow-blue-500/10 focus-visible:ring-blue-500',
    iconWrap:
      'bg-blue-50 text-blue-600 ring-1 ring-blue-100 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600',
    badge: 'bg-blue-50/90 text-blue-700 ring-1 ring-blue-200/70',
    ctaText: 'text-blue-600 group-hover:text-blue-700',
  },
};

const getAppMeta = (appCode) => {
  const normalizedCode = typeof appCode === 'string' ? appCode.trim().toUpperCase() : '';
  return APP_CONFIGS[normalizedCode] || FALLBACK_APP_CONFIG;
};

const BrandHeader = () => (
  <header className="w-full max-w-7xl mx-auto pt-7 pb-4 px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
    <div className="flex items-center gap-3">
      <div className="h-10 w-10 rounded-md bg-gradient-to-tr from-indigo-600 via-violet-600 to-blue-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 shrink-0">
        <Layers className="w-5 h-5" aria-hidden="true" />
      </div>
      <div>
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold tracking-tight text-slate-900">
            Interface Hub
          </span>
          <span className="hidden md:inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-600/15">
            One destination. Multiple ways to connect.
          </span>
        </div>
        <p className="text-xs sm:text-sm text-slate-500">
          Connected experiences, powered by Interface Hub.
        </p>
      </div>
    </div>
  </header>
);

// const MinimalFooter = () => (
//   <footer className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8 mt-auto border-t border-slate-200/70">
//     <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-left text-xs sm:text-sm text-slate-500">
//       <p className="font-medium text-slate-600">Powered by Interface Hub</p>
//       <p>Bringing businesses and customers closer.</p>
//     </div>
//   </footer>
// );

const LoadingSkeletonState = () => (
  <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
    {/* Hero Skeleton */}
    <div className="text-center max-w-2xl mx-auto mb-10">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 border border-indigo-100 shadow-xs text-xs font-medium text-indigo-700 mb-5">
        <span className="h-2 w-2 rounded-full bg-indigo-600 animate-pulse" aria-hidden="true" />
        <span>Preparing your shop experiences...</span>
      </div>
      <div className="h-9 w-72 sm:w-96 bg-slate-200/80 rounded-xl mx-auto mb-3 animate-pulse" />
      <div className="h-5 w-48 bg-slate-200/70 rounded-lg mx-auto mb-3 animate-pulse" />
      <div className="h-4 w-80 sm:w-[28rem] bg-slate-200/60 rounded-lg mx-auto animate-pulse" />
    </div>

    {/* Shop Card Skeleton */}
    {/* <div className="max-w-md mx-auto mb-10">
      <div className="h-16 rounded-lg bg-white/80 border border-slate-200/80 px-5 flex items-center gap-3.5 shadow-xs animate-pulse">
        <div className="h-10 w-10 rounded-xl bg-slate-200/80 shrink-0" />
        <div className="flex-1 space-y-2">
          <div className="h-3 w-24 bg-slate-200/70 rounded" />
          <div className="h-4 w-44 bg-slate-200/80 rounded" />
        </div>
      </div>
    </div> */}

    {/* Application Cards Skeleton */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[0, 1, 2].map((index) => (
        <div
          key={index}
          className="rounded-lg bg-white/85 border border-slate-200/80 p-6 shadow-sm animate-pulse flex flex-col justify-between min-h-[230px]"
        >
          <div>
            <div className="flex items-start justify-between mb-5">
              <div className="h-12 w-12 rounded-full bg-slate-200/80" />
              <div className="h-6 w-20 rounded-full bg-slate-200/70" />
            </div>
            <div className="h-5 w-36 bg-slate-200/80 rounded mb-2.5" />
            <div className="space-y-2">
              <div className="h-3.5 w-full bg-slate-200/65 rounded" />
              <div className="h-3.5 w-4/5 bg-slate-200/65 rounded" />
            </div>
          </div>
          <div className="h-4 w-28 bg-slate-200/75 rounded mt-6" />
        </div>
      ))}
    </div>
  </main>
);

const ErrorState = ({ message, onRetry, isRetrying }) => (
  <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12">
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="w-full max-w-md rounded-lg bg-white/95 backdrop-blur-sm border border-slate-200/90 shadow-xl shadow-slate-900/5 p-8 text-center"
      role="alert"
    >
      <div className="mx-auto mb-5 h-14 w-14 rounded-full bg-rose-50 text-rose-600 ring-1 ring-rose-100 flex items-center justify-center">
        <AlertCircle className="w-7 h-7" aria-hidden="true" />
      </div>
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 mb-2">
        Shop Not Available
      </h1>
      <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
        {message}
      </p>
      <button
        type="button"
        onClick={onRetry}
        disabled={isRetrying}
        className="inline-flex items-center justify-center gap-2 w-full py-2 px-5 rounded-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold text-sm sm:text-base shadow-md shadow-indigo-600/20 transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2"
      >
        <RefreshCw className={`w-4 h-4 ${isRetrying ? 'animate-spin' : ''}`} aria-hidden="true" />
        <span>{isRetrying ? 'Checking again...' : 'Try Again'}</span>
      </button>
    </motion.div>
  </main>
);


const ApplicationCard = ({ app, index }) => {
  const meta = getAppMeta(app.appCode);
  const IconComponent = meta.icon;
  const displayName = app.appName || meta.defaultTitle;

  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleClick = (event) => {
    if (isRedirecting || !app.signupUrl) {
      event.preventDefault();
      return;
    }

    setIsRedirecting(true);
  };

  return (
    <motion.a
      href={app.signupUrl || undefined}
      onClick={handleClick}
      aria-disabled={isRedirecting || !app.signupUrl}
      aria-label={`Join ${displayName}`}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: Math.min(index * 0.08, 0.32),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={!isRedirecting ? { y: -4 } : undefined}
      whileTap={!isRedirecting ? { scale: 0.99 } : undefined}
      className={`group relative flex flex-col justify-between rounded-lg bg-white/95 backdrop-blur-sm border border-slate-200/90 p-6 sm:p-7 shadow-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
        meta.accent.cardHover
      } ${
        isRedirecting
          ? 'opacity-75 cursor-wait pointer-events-none'
          : 'cursor-pointer'
      }`}
    >
      <div>
        <div className="flex items-start justify-between gap-4 mb-5">
          <div
            className={`h-12 w-12 rounded-full flex items-center justify-center transition-all duration-200 group-hover:scale-105 ${meta.accent.iconWrap}`}
          >
            <IconComponent
              className="w-6 h-6 transition-transform duration-200 group-hover:scale-105"
              aria-hidden="true"
            />
          </div>

          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ${meta.accent.badge}`}
          >
            {meta.badge}
          </span>
        </div>

        <h2 className="text-xl font-bold tracking-tight text-slate-900 mb-2">
          {displayName}
        </h2>

        <p className="text-sm text-slate-600 leading-relaxed">
          {meta.description}
        </p>
      </div>

      <div
        className={`mt-7 pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold transition-colors ${meta.accent.ctaText}`}
      >
        <span>
          {isRedirecting ? 'Redirecting...' : meta.cta}
        </span>

        {isRedirecting ? (
          <RefreshCw
            className="w-4 h-4 animate-spin"
            aria-label="Redirecting"
          />
        ) : (
          <ArrowRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        )}
      </div>
    </motion.a>
  );
};

const JoinPage = () => {
  const { tenantId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const activeControllerRef = useRef(null);

  const fetchJoinInfo = useCallback(async () => {
    if (activeControllerRef.current) {
      activeControllerRef.current.abort();
    }

    const controller = new AbortController();
    activeControllerRef.current = controller;

    if (!tenantId || !String(tenantId).trim()) {
      setData(null);
      setError('Invalid or missing shop QR code. Please scan the code again.');
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const response = await axios.get(`${API_BASE}/api/public/join/${tenantId}`, {
        signal: controller.signal,
      });

      if (controller.signal.aborted) return;

      const payload = response.data;
      const applications = Array.isArray(payload?.applications) ? payload.applications : [];

      if (!payload || applications.length === 0) {
        const emptyMessage = 'This shop is not available or has no active applications';
        setData(null);
        setError(emptyMessage);
        return;
      }

      setData({
        ...payload,
        applications,
      });
    } catch (err) {
      if (controller.signal.aborted || axios.isCancel(err)) {
        return;
      }

      console.error('Join page error:', err);
      const message =
        err.response?.data?.error ||
        'This shop is not available or has no active applications';
      setData(null);
      setError(message);
      toast.error(message);
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false);
      }
    }
  }, [tenantId]);

  useEffect(() => {
    fetchJoinInfo();

    return () => {
      if (activeControllerRef.current) {
        activeControllerRef.current.abort();
      }
    };
  }, [fetchJoinInfo]);

  const applications = Array.isArray(data?.applications) ? data.applications : [];
  const isSingleApp = applications.length === 1;

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col overflow-x-hidden bg-gradient-to-br from-slate-50 via-indigo-50/55 to-blue-50/70 text-slate-900">
        {/* Subtle decorative background gradients */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-violet-200/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/3 -left-28 h-80 w-80 rounded-full bg-indigo-200/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 right-1/4 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl"
        />

        <BrandHeader />

        {loading ? (
          <LoadingSkeletonState />
        ) : error || !data || applications.length === 0 ? (
          <ErrorState
            message={error || 'This shop is not available or has no active applications'}
            onRetry={fetchJoinInfo}
            isRetrying={loading}
          />
        ) : (
          <motion.main
            key={tenantId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12"
          >
            {/* Hero Section */}
            <motion.section
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="text-center max-w-2xl mx-auto mb-8 sm:mb-10"
            >
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/90 border border-indigo-100 text-xs font-medium text-indigo-700 shadow-2xs mb-4">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" aria-hidden="true" />
                <span>Your journey starts here.</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-3">
                Welcome to Interface Hub
              </h1>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Choose an experience below to connect with this shop and start enjoying exclusive benefits.
              </p>
            </motion.section>

            {/* Shop Identity Card */}
            {/* {data.companyEmail && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-md mx-auto mb-10"
              >
                <div className="flex items-center gap-3.5 rounded-md bg-white/95 backdrop-blur-sm border border-slate-200/90 px-4 py-3.5 shadow-xs">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-50 to-blue-100 text-indigo-600 ring-1 ring-indigo-100 flex items-center justify-center shrink-0">
                    <Store className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1 text-left">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Connecting with
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-slate-800 truncate">
                      {data.companyEmail}
                    </p>
                  </div>
                </div>
              </motion.div>
            )} */}

            {/* Application Selection Section */}
            <section aria-label="Available applications" className="mb-14">
              <div
                className={
                  isSingleApp
                    ? 'max-w-md mx-auto grid grid-cols-1 gap-6'
                    : 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
                }
              >
                {applications.map((app, index) => (
                  <ApplicationCard
                    key={app.appCode || app.signupUrl || index}
                    app={app}
                    index={index}
                  />
                ))}
              </div>
            </section>

            {/* Trust / Brand Section */}
            <motion.section
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              aria-labelledby="trust-heading"
              className="rounded-lg bg-white/80 backdrop-blur-sm border border-slate-200/80 p-6 sm:p-8 shadow-2xs"
            >
              <h2
                id="trust-heading"
                className="text-center text-base sm:text-lg font-semibold text-slate-900 mb-6"
              >
                Everything you need, connected in one place.
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
                <div className="flex items-start gap-3 rounded-md bg-slate-50/80 p-4 border border-slate-100">
                  <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800">
                      Simple and secure signup
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Get started quickly through your selected shop experience.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-md bg-slate-50/80 p-4 border border-slate-100">
                  <Store className="w-5 h-5 text-violet-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800">
                      Connected shop experiences
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Access active programs tailored to the shop you scanned.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-md bg-slate-50/80 p-4 border border-slate-100">
                  <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800">
                      Exclusive customer benefits
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Unlock rewards, referrals, or offers right from the start.
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>
          </motion.main>
        )}

        {/* <MinimalFooter /> */}
      </div>
    </MotionConfig>
  );
};

export default JoinPage;