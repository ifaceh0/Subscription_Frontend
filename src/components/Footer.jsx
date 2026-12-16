import { useTranslation } from 'react-i18next';
import { Mail, ShieldCheck, Globe2, ArrowRight } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-400 pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-10">
          {/* Brand & Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-2xs">
                <Globe2 className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight text-white">
                Interface<span className="text-indigo-400">Hub</span>
              </span>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t(
                'footer.description',
                'Manage all your subscriptions in one secure place. Worldwide support with localized pricing.'
              )}
            </p>

            <div className="inline-flex items-center gap-2 text-xs font-medium text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-lg">
              <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0" />
              {t('footer.secure', 'Bank-grade Security')}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div className="space-y-3.5">
              <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                {t('footer.product', 'Product')}
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="/subscription"
                    className="text-slate-400 hover:text-white transition-colors duration-150 inline-block"
                  >
                    {t('footer.pricing', 'Pricing')}
                  </a>
                </li>
                <li>
                  <a
                    href="/support"
                    className="text-slate-400 hover:text-white transition-colors duration-150 inline-block"
                  >
                    {t('footer.support', 'Help & Support')}
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                {t('footer.legal', 'Legal')}
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="/privacy"
                    className="text-slate-400 hover:text-white transition-colors duration-150 inline-block"
                  >
                    {t('footer.privacyPolicy', 'Privacy Policy')}
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    className="text-slate-400 hover:text-white transition-colors duration-150 inline-block"
                  >
                    {t('footer.termsOfService', 'Terms of Service')}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Interactive Contact / Action Column */}
          <div className="lg:col-span-4 space-y-3.5">
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
              {t('footer.getInTouch', 'Get in Touch')}
            </h4>
            <p className="text-sm text-slate-400 leading-relaxed">
              Have questions? Our global support team is available 24/7.
            </p>
            <div className="pt-1">
              <a
                href="mailto:support@ifaceh.com"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-slate-900 text-sm font-medium text-slate-200 hover:text-white hover:bg-slate-800 transition-colors border border-slate-800 hover:border-slate-700 group"
              >
                <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>support@ifaceh.com</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-slate-400" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-slate-800/90 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs">
          <p className="text-slate-500 order-2 sm:order-1">
            © {currentYear} Interface Hub. {t('footer.rights', 'All rights reserved.')}
          </p>
          <div className="flex items-center gap-6 order-1 sm:order-2">
            <p className="text-slate-500">
              {t('footer.poweredBy', 'Powered by secure global billing infrastructure')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;