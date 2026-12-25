'use client';

import React, { useState } from 'react';
import { ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatSgdPrice } from '../../data/resourcesCatalog';

export interface DigitalResourceCardProps {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  badge?: string;
  badgeVariant?: 'maroon' | 'gold';
  inclusions?: string[];
  volumeOrType?: string;
  hideImage?: boolean;
}

/**
 * Matches the SEYOL Products page card design (`ProductCard.tsx`) cleanly
 * without rating pills, extra category clutter, or placeholder PDF badges.
 */
export const DigitalResourceProductCard: React.FC<DigitalResourceCardProps> = ({
  id,
  title,
  description,
  price,
  image,
  badge,
  badgeVariant = 'maroon',
  inclusions,
  volumeOrType = 'Digital PDF Resource',
  hideImage = false,
}) => {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const safePrice = Number.isFinite(Number(price)) ? Math.max(0, Number(price)) : 0;
  const displayPrice = formatSgdPrice(safePrice);
  const imageSrc = imgError || !image ? '/images/baby-arrived.jpg' : image;

  const handleAddToCart = () => {
    addToCart({
      id,
      title,
      price: safePrice,
      currency: 'SGD',
      volumeOrType,
      image: imageSrc,
      isDigital: true,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className="bg-white rounded-3xl border border-[#EADBCC]/90 overflow-hidden shadow-warm-sm hover:shadow-warm-xl hover:border-[#7B1131]/30 transition-all duration-500 flex flex-col group h-full font-sans relative border-t-4 hover:border-t-[#7B1131] hover:-translate-y-1">
      {!hideImage && (
        <div className="relative block overflow-hidden h-48 sm:h-52 w-full bg-[#FAF7F2] shrink-0">
          <img
            src={imageSrc}
            alt={title}
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
          {badge && (
            <div className="absolute top-3 left-3.5 z-10">
              <span
                className={`inline-block px-3 py-1 rounded-full text-[10px] font-heading font-extrabold uppercase tracking-wider shadow-sm ${
                  badgeVariant === 'gold'
                    ? 'bg-[#C8A45D] text-[#3A1D1D]'
                    : 'bg-[#7B1131] text-white'
                }`}
              >
                {badge}
              </span>
            </div>
          )}
        </div>
      )}

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          {hideImage && badge && (
            <span className="inline-block px-3 py-1 rounded-full text-[10px] font-heading font-extrabold uppercase tracking-wider bg-[#FAF0EB] text-[#7B1131] border border-[#EAC8D2]">
              {badge}
            </span>
          )}

          <h3 className="font-heading text-lg sm:text-xl font-bold text-[#3a1d1d] group-hover:text-[#7B1131] transition-colors leading-snug">
            {title}
          </h3>

          <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed font-normal">
            {description}
          </p>

          {inclusions && inclusions.length > 0 && (
            <div className="bg-[#FAF6EE] p-3.5 rounded-2xl border border-[#EAE1D5]/80 space-y-1.5 mt-2">
              <strong className="text-[10px] font-bold uppercase tracking-wider text-[#7B1131] block">
                Includes
              </strong>
              <ul className="space-y-1 text-xs text-[#3A1D1D]">
                {inclusions.map((inc) => (
                  <li key={inc} className="flex items-start gap-1.5">
                    <span className="text-[#7B1131] font-bold mt-0.5">✓</span>
                    <span className="leading-snug text-[#4A2626]">{inc}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-3">
          <div className="font-heading font-extrabold text-xl sm:text-2xl text-[#7B1131] leading-tight">
            {displayPrice}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className={`px-4 sm:px-5 py-2.5 rounded-full font-bold text-xs flex items-center space-x-1.5 transition-all duration-300 shadow-sm cursor-pointer active:scale-95 ${
              added
                ? 'bg-emerald-600 text-white shadow-emerald-200'
                : 'bg-[#7B1131] hover:bg-[#5e0c24] text-white hover:shadow-warm-md'
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4" />
                <span>Added to Cart</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Add to Cart</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
