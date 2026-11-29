'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';

export interface CustomSelectOption {
  value: string;
  label: string;
  dotClass?: string;
}

interface CustomSelectProps {
  value: string;
  options: CustomSelectOption[];
  onChange: (value: string) => void;
  disabled?: boolean;
  triggerClassName?: string;
  menuAlign?: 'left' | 'right';
  placeholder?: string;
  fullWidth?: boolean;
  name?: string;
}

export const CustomSelect: React.FC<CustomSelectProps> = ({
  value,
  options,
  onChange,
  disabled = false,
  triggerClassName = '',
  menuAlign = 'right',
  placeholder = 'Select...',
  fullWidth = false,
  name,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((o) => o.value === value);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <div ref={containerRef} className={`relative ${fullWidth ? 'w-full block' : 'inline-block'}`}>
      {name && <input type="hidden" name={name} value={value} />}
      <button
        type="button"
        disabled={disabled}
        onClick={(e) => {
          e.stopPropagation();
          if (!disabled) setIsOpen((prev) => !prev);
        }}
        className={`${fullWidth ? 'w-full' : ''} inline-flex items-center justify-between gap-2 text-xs font-bold px-3 py-2 rounded-xl border transition-all cursor-pointer select-none disabled:opacity-60 disabled:cursor-not-allowed ${
          triggerClassName ||
          'bg-white border-stone-200 text-stone-800 hover:border-[#7B1131]/50 shadow-2xs'
        }`}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="flex items-center gap-1.5 truncate">
          {selectedOption?.dotClass && (
            <span className={`w-2 h-2 rounded-full shrink-0 ${selectedOption.dotClass}`} />
          )}
          <span>{selectedOption?.label || placeholder}</span>
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 shrink-0 opacity-70 transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>

      {isOpen && (
        <div
          className={`absolute top-full mt-1.5 z-[120] ${
            fullWidth ? 'w-full min-w-[180px]' : 'min-w-[165px]'
          } max-h-60 overflow-y-auto rounded-2xl bg-white border border-[#EAE1D5] shadow-xl p-1.5 space-y-0.5 animate-fadeIn ${
            menuAlign === 'right' ? 'right-0' : 'left-0'
          }`}
          role="listbox"
        >
          {options.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={(e) => {
                  e.stopPropagation();
                  onChange(opt.value);
                  setIsOpen(false);
                }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs transition-colors cursor-pointer text-left ${
                  isSelected
                    ? 'bg-[#7B1131] text-white font-bold shadow-2xs'
                    : 'text-stone-700 hover:bg-[#FAF6EE] hover:text-[#7B1131] font-medium'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  {opt.dotClass && (
                    <span
                      className={`w-2 h-2 rounded-full shrink-0 ${
                        isSelected ? 'bg-white' : opt.dotClass
                      }`}
                    />
                  )}
                  <span className="truncate">{opt.label}</span>
                </span>
                {isSelected && <Check className="w-3.5 h-3.5 shrink-0 text-white" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
