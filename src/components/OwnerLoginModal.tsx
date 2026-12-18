import { useState, type FormEvent } from 'react';
import { Eye, Lock, LogOut, ShoppingBag, Star, X } from 'lucide-react';
import { PRODUCTS } from '../data/hmaData';
import {
  hasOwnerCredentialConfigured,
  OWNER_EMAIL,
  setupOwnerPassword,
  verifyOwnerLogin,
} from '../utils/ownerAuth';
import { getAverageRating, getStatsForProduct, type ProductStats } from '../utils/productStats';

interface OwnerLoginModalProps {
  open: boolean;
  isOwnerLoggedIn: boolean;
  productStats: Record<string, ProductStats>;
  onClose: () => void;
  onLoginSuccess: () => void;
  onLogout: () => void;
}

export function OwnerLoginModal({
  open,
  isOwnerLoggedIn,
  productStats,
  onClose,
  onLoginSuccess,
  onLogout,
}: OwnerLoginModalProps) {
  const [isConfigured, setIsConfigured] = useState<boolean>(() =>
    hasOwnerCredentialConfigured(),
  );
  const [email, setEmail] = useState(OWNER_EMAIL);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      if (!isConfigured) {
        if (password !== confirmPassword) {
          setError('Passwords do not match.');
          setSubmitting(false);
          return;
        }
        const res = await setupOwnerPassword(email, password);
        if (!res.ok) {
          setError(res.error ?? 'Could not configure owner password.');
          setSubmitting(false);
          return;
        }
        setIsConfigured(true);
        setPassword('');
        setConfirmPassword('');
        onLoginSuccess();
        onClose();
        return;
      }

      const res = await verifyOwnerLogin(email, password);
      if (!res.ok) {
        setError(res.error ?? 'Incorrect email or password.');
        setSubmitting(false);
        return;
      }
      setPassword('');
      onLoginSuccess();
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Owner Login"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white border border-[#E5E5E5] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E5E5E5] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#301A0A]" />
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#111111]">
              {isOwnerLoggedIn
                ? 'Owner Overview'
                : isConfigured
                  ? 'Owner Login'
                  : 'Create Owner Password'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 flex items-center justify-center text-[#555555] hover:text-[#111111]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6">
          {isOwnerLoggedIn ? (
            <div className="space-y-5">
              <div className="border border-[#E5E5E5] bg-[#FAFAFA] p-4 space-y-1">
                <p className="text-[11px] uppercase tracking-wider text-[#666666]">
                  Signed in as Store Owner
                </p>
                <p className="text-sm font-semibold text-[#111111]">{OWNER_EMAIL}</p>
                <p className="text-xs text-[#555555]">
                  Bought counts are visible only while you are logged in. Customers only see Views
                  and 5-Star Ratings.
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#111111]">
                  Product Summary
                </p>
                <div className="border border-[#E5E5E5] divide-y divide-[#EEEEEE]">
                  {PRODUCTS.map((product) => {
                    const stats = getStatsForProduct(productStats, product.id);
                    const avg = getAverageRating(stats);
                    return (
                      <div key={product.id} className="p-3.5 space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold text-[#111111]">
                            {product.name}
                          </span>
                          <span className="font-sans tabular-nums text-xs font-medium text-[#555555]">
                            {product.priceFormatted}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-xs font-sans tabular-nums text-[#555555]">
                          <span className="inline-flex items-center gap-1">
                            <Eye className="w-3.5 h-3.5 text-[#111111]" />
                            <strong className="text-[#111111]">{stats.views}</strong> Views
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <ShoppingBag className="w-3.5 h-3.5 text-[#301A0A]" />
                            <strong className="text-[#111111]">{stats.bought}</strong> Bought
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
                            <strong className="text-[#111111]">{avg.toFixed(1)}</strong> (
                            {stats.ratingCount})
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="w-full inline-flex items-center justify-center gap-2 border border-[#111111] bg-white hover:bg-[#111111] text-[#111111] hover:text-white py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-xs text-[#555555] leading-relaxed">
                {isConfigured
                  ? 'Sign in as the store owner to view private Bought counts across your products.'
                  : 'First-time setup: create your owner password so only you can view Bought counts while customers see Views and Ratings.'}
              </p>

              {error && (
                <p className="border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  {error}
                </p>
              )}

              <div>
                <label className="block text-[11px] font-medium text-[#555555] mb-1">
                  Owner Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full h-10 border border-[#D4D4D4] px-3 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                />
              </div>

              <div>
                <label className="block text-[11px] font-medium text-[#555555] mb-1">
                  {isConfigured ? 'Password' : 'New Owner Password (min 6 chars)'}
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-10 border border-[#D4D4D4] px-3 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                />
              </div>

              {!isConfigured && (
                <div>
                  <label className="block text-[11px] font-medium text-[#555555] mb-1">
                    Confirm Owner Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full h-10 border border-[#D4D4D4] px-3 text-xs text-[#111111] focus:outline-none focus:border-[#111111]"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-[#301A0A] hover:bg-[#432610] text-white py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors disabled:opacity-60"
              >
                {submitting
                  ? 'Verifying...'
                  : isConfigured
                    ? 'Sign In'
                    : 'Save & Sign In'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
