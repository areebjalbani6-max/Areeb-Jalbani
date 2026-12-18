import { useEffect } from 'react';
import { X } from 'lucide-react';
import { HMA_CONTACT_NUMBER, POLICIES, type PolicyType } from '../data/hmaData';

interface PolicyModalProps {
  activePolicy: PolicyType | null;
  onSelectPolicy: (policy: PolicyType) => void;
  onClose: () => void;
}

export function PolicyModal({ activePolicy, onSelectPolicy, onClose }: PolicyModalProps) {
  useEffect(() => {
    if (!activePolicy) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activePolicy, onClose]);

  if (!activePolicy) return null;

  const policy = POLICIES[activePolicy];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="policy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white border border-[#E5E5E5] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar with Policy Switch Tabs */}
        <div className="px-6 py-4 border-b border-[#E5E5E5] flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-1 p-1 bg-[#F5F5F5] border border-[#E5E5E5]">
            {(['shipping', 'exchange'] as PolicyType[]).map((key) => {
              const selected = activePolicy === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelectPolicy(key)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    selected
                      ? 'bg-[#111111] text-white'
                      : 'text-[#555555] hover:text-[#111111]'
                  }`}
                >
                  {POLICIES[key].label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close policy details"
            className="inline-flex items-center justify-center w-9 h-9 text-[#555555] hover:text-[#111111] hover:bg-[#F5F5F5] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7A6345] mb-2">
              HMA Store Policy
            </p>
            <h3
              id="policy-modal-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#111111]"
            >
              {policy.title}
            </h3>
          </div>

          <p className="text-sm sm:text-base font-medium text-[#111111] bg-[#FAFAFA] border border-[#E5E5E5] p-4">
            {policy.highlight}
          </p>

          <ul className="space-y-3 text-sm text-[#555555] leading-relaxed">
            {policy.points.map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <span className="text-[#111111] font-semibold mt-0.5">·</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="px-6 py-4 border-t border-[#E5E5E5] bg-[#FAFAFA] flex items-center justify-between gap-4">
          <p className="text-xs text-[#555555]">
            Support:{' '}
            <a
              href={`tel:${HMA_CONTACT_NUMBER}`}
              className="font-sans tabular-nums tracking-wide font-semibold text-[#111111] hover:text-[#7A6345]"
            >
              {HMA_CONTACT_NUMBER}
            </a>
          </p>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-[#111111] hover:bg-[#333333] transition-colors min-h-[36px]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
