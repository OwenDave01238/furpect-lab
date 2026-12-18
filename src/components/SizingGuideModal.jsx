import { useState } from 'react';
import { X, Ruler, Sparkles } from 'lucide-react';
import { BREED_RECOMMENDATIONS, BREED_SIZING_GUIDE } from '../data/storeData';

export default function SizingGuideModal({ isOpen, onClose }) {
  const [selectedBreed, setSelectedBreed] = useState('Shih Tzu');

  if (!isOpen) return null;

  const recommended = BREED_RECOMMENDATIONS[selectedBreed] || 'S / M';

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-0 backdrop-blur-xs sm:items-center sm:p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-3xl bg-[#FDF8F3] p-5 shadow-xl sm:rounded-3xl sm:p-7">
        <div className="flex items-center justify-between border-b border-[#EADFD5] pb-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E7EFE3] text-[#3E5338]">
              <Ruler className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-xl font-bold text-[#3E322B]">
                Small Dog Breed Sizing Guide
              </h2>
              <p className="text-xs text-[#6E5D53]">
                Measure chest girth (widest part behind front legs) for the best fit.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#3E322B] hover:bg-[#F5EBE0]"
            aria-label="Close sizing guide"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-5 rounded-2xl border border-[#E2D5C8] bg-white p-4">
          <label
            htmlFor="breed-helper"
            className="block text-xs font-bold uppercase tracking-wide text-[#6E5D53]"
          >
            Quick Breed Fit Helper
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <select
              id="breed-helper"
              value={selectedBreed}
              onChange={(e) => setSelectedBreed(e.target.value)}
              className="min-h-[44px] rounded-xl border border-[#E2D5C8] bg-[#FDF8F3] px-3.5 py-2 text-sm font-bold text-[#3E322B] focus:border-[#6D8764] focus:outline-none"
            >
              {Object.keys(BREED_RECOMMENDATIONS).map((breed) => (
                <option key={breed} value={breed}>
                  {breed}
                </option>
              ))}
            </select>

            <div className="inline-flex items-center gap-2 rounded-xl bg-[#FCE8DC] px-4 py-2.5 text-sm font-bold text-[#3E322B]">
              <Sparkles className="h-4 w-4 text-[#C27852]" />
              Typical Size: <span className="text-[#8F4722]">{recommended}</span>
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {BREED_SIZING_GUIDE.map((row) => (
            <div
              key={row.size}
              className="rounded-2xl border border-[#EADFD5] bg-white p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center rounded-xl bg-[#3E322B] px-3 py-1 text-sm font-extrabold text-white">
                  Size {row.size}
                </span>
                <span className="text-xs font-bold text-[#6D8764]">{row.fitNote}</span>
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 text-xs">
                <div className="rounded-xl bg-[#FDF8F3] p-2.5">
                  <span className="block text-[11px] text-[#6E5D53]">Weight</span>
                  <span className="font-bold text-[#3E322B]">{row.weight}</span>
                </div>
                <div className="rounded-xl bg-[#FDF8F3] p-2.5">
                  <span className="block text-[11px] text-[#6E5D53]">Chest</span>
                  <span className="font-bold text-[#3E322B]">{row.chest}</span>
                </div>
                <div className="rounded-xl bg-[#FDF8F3] p-2.5">
                  <span className="block text-[11px] text-[#6E5D53]">Back Length</span>
                  <span className="font-bold text-[#3E322B]">{row.backLength}</span>
                </div>
              </div>

              <p className="mt-2.5 text-xs text-[#6E5D53]">
                <span className="font-bold text-[#3E322B]">Common Breeds:</span>{' '}
                {row.breeds.join(', ')}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
