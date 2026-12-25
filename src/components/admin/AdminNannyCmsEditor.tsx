'use client';

import React, { useRef, useState } from 'react';
import { Plus, RotateCcw, Sparkles, Trash2, Upload } from 'lucide-react';
import {
  useCmsContent,
  type NannyFeatureCardItem,
} from '../../context/CmsDynamicContext';

interface AdminNannyCmsEditorProps {
  onNotify?: (msg: string) => void;
  onJumpToTestimonials?: () => void;
}

function resizeImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = document.createElement('img');
      img.src = (event.target?.result as string) || '';
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        const maxDim = 900;
        if (width > maxDim || height > maxDim) {
          if (width > height) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          } else {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve((event.target?.result as string) || '');
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.74));
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
}

function ImageField({
  label,
  value,
  onChange,
  onNotify,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  onNotify?: (msg: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await resizeImageFile(file);
      onChange(dataUrl);
      onNotify?.(`Updated ${label}: ${file.name}`);
    } catch {
      onNotify?.(`Could not process image: ${file.name}`);
    } finally {
      if (inputRef.current) inputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-[10px] font-bold text-stone-600">{label}</label>
      <div className="flex items-center gap-2">
        {value && (
          <img
            src={value}
            alt={label}
            className="w-12 h-12 rounded-lg object-cover border border-stone-200 shrink-0"
          />
        )}
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/assets4/..."
          className="flex-1 px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
        />
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="px-2.5 py-1.5 rounded bg-stone-100 hover:bg-stone-200 text-stone-700 text-[11px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer"
        >
          <Upload className="w-3 h-3" />
          <span>Upload</span>
        </button>
      </div>
    </div>
  );
}

export function AdminNannyCmsEditor({
  onNotify,
  onJumpToTestimonials,
}: AdminNannyCmsEditorProps) {
  const { nannyPageData, updateNannyPage, resetNannyPage } = useCmsContent();
  const [activeSubSection, setActiveSubSection] = useState<
    'hero-benefits' | 'care-right' | 'packages-journey' | 'faq-related-other'
  >('hero-benefits');

  const notify = (msg: string) => onNotify?.(msg);

  return (
    <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-3">
        <div>
          <h3 className="font-heading text-lg font-bold text-stone-900">
            Stay-In Confinement Nanny Support (SCN) — Full Page CMS
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Edit hero copy, images, 4 feature cards, SCN responsibilities, Right for Your Baby card, 5 packages, 5-step booking journey, FAQs, related cards, and Starter Pack copy.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            resetNannyPage();
            notify('Reset Stay-In Confinement Nanny page to default copy');
          }}
          className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Nanny CMS</span>
        </button>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'hero-benefits', label: '1. Hero & 4 Benefits' },
          { id: 'care-right', label: '2. What SCN Covers & Right For You' },
          { id: 'packages-journey', label: '3. Packages & Booking Journey' },
          { id: 'faq-related-other', label: '4. FAQ, Related, Testimonials & Pack' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveSubSection(tab.id as typeof activeSubSection)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              activeSubSection === tab.id
                ? 'bg-[#7B1131] text-white'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* SUBTAB 1: HERO + 4 FEATURE CARDS */}
      {activeSubSection === 'hero-benefits' && (
        <div className="space-y-6">
          <div className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B1131]">
              Section 1 — Hero Banner
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-stone-600 mb-1">
                  Hero Title (Main)
                </label>
                <input
                  type="text"
                  value={nannyPageData.hero.titlePrefix}
                  onChange={(e) =>
                    updateNannyPage({
                      hero: { ...nannyPageData.hero, titlePrefix: e.target.value },
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-stone-600 mb-1">
                  Hero Italic Highlight
                </label>
                <input
                  type="text"
                  value={nannyPageData.hero.titleHighlight}
                  onChange={(e) =>
                    updateNannyPage({
                      hero: { ...nannyPageData.hero, titleHighlight: e.target.value },
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-stone-600 mb-1">
                Hero Description
              </label>
              <textarea
                rows={3}
                value={nannyPageData.hero.description}
                onChange={(e) =>
                  updateNannyPage({
                    hero: { ...nannyPageData.hero, description: e.target.value },
                  })
                }
                className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
              />
            </div>
            <ImageField
              label="Hero Image"
              value={nannyPageData.hero.imageSrc}
              onChange={(val) =>
                updateNannyPage({
                  hero: { ...nannyPageData.hero, imageSrc: val },
                })
              }
              onNotify={onNotify}
            />
          </div>

          <div className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B1131]">
              Section 2 — Key Benefits (4 Cards)
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {nannyPageData.featureCards.map((card, idx) => (
                <div
                  key={card.id}
                  className="p-3 rounded-xl bg-white border border-stone-200 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-stone-800">
                      Card {idx + 1}
                    </span>
                    <select
                      value={card.iconKey}
                      onChange={(e) => {
                        const iconKey = e.target.value as NannyFeatureCardItem['iconKey'];
                        updateNannyPage({
                          featureCards: nannyPageData.featureCards.map((item) =>
                            item.id === card.id ? { ...item, iconKey } : item,
                          ),
                        });
                      }}
                      className="px-2 py-1 text-[11px] border border-stone-200 rounded bg-white"
                    >
                      <option value="nanny">Shield / Nanny</option>
                      <option value="license">Award / License</option>
                      <option value="choice">Users / Choice</option>
                      <option value="support">Heart / Support</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    value={card.title}
                    onChange={(e) =>
                      updateNannyPage({
                        featureCards: nannyPageData.featureCards.map((item) =>
                          item.id === card.id ? { ...item, title: e.target.value } : item,
                        ),
                      })
                    }
                    className="w-full px-2.5 py-1.5 text-xs font-bold border border-stone-200 rounded bg-white"
                  />
                  <textarea
                    rows={2}
                    value={card.description}
                    onChange={(e) =>
                      updateNannyPage({
                        featureCards: nannyPageData.featureCards.map((item) =>
                          item.id === card.id
                            ? { ...item, description: e.target.value }
                            : item,
                        ),
                      })
                    }
                    className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: WHAT YOUR SCN TAKES CARE OF + RIGHT FOR YOUR BABY */}
      {activeSubSection === 'care-right' && (
        <div className="space-y-6">
          <div className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B1131]">
              Section 3 — What Your SCN Takes Care Of
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-stone-600 mb-1">
                  Title Prefix
                </label>
                <input
                  type="text"
                  value={nannyPageData.careSection.titlePrefix}
                  onChange={(e) =>
                    updateNannyPage({
                      careSection: {
                        ...nannyPageData.careSection,
                        titlePrefix: e.target.value,
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-stone-600 mb-1">
                  Title Italic Highlight
                </label>
                <input
                  type="text"
                  value={nannyPageData.careSection.titleHighlight}
                  onChange={(e) =>
                    updateNannyPage({
                      careSection: {
                        ...nannyPageData.careSection,
                        titleHighlight: e.target.value,
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-stone-600 mb-1">
                Section Description
              </label>
              <textarea
                rows={2}
                value={nannyPageData.careSection.description}
                onChange={(e) =>
                  updateNannyPage({
                    careSection: {
                      ...nannyPageData.careSection,
                      description: e.target.value,
                    },
                  })
                }
                className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {nannyPageData.careSection.items.map((item, idx) => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-white border border-stone-200 space-y-2"
                >
                  <span className="text-[10px] font-bold uppercase text-stone-400">
                    Responsibility {idx + 1}
                  </span>
                  <input
                    type="text"
                    value={item.title}
                    onChange={(e) =>
                      updateNannyPage({
                        careSection: {
                          ...nannyPageData.careSection,
                          items: nannyPageData.careSection.items.map((row) =>
                            row.id === item.id ? { ...row, title: e.target.value } : row,
                          ),
                        },
                      })
                    }
                    className="w-full px-2.5 py-1.5 text-xs font-bold border border-stone-200 rounded bg-white"
                  />
                  <textarea
                    rows={3}
                    value={item.description}
                    onChange={(e) =>
                      updateNannyPage({
                        careSection: {
                          ...nannyPageData.careSection,
                          items: nannyPageData.careSection.items.map((row) =>
                            row.id === item.id
                              ? { ...row, description: e.target.value }
                              : row,
                          ),
                        },
                      })
                    }
                    className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B1131]">
              Section 4 — Is Stay-In Confinement Care Right for Your Baby?
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-stone-600 mb-1">
                  Title Prefix
                </label>
                <input
                  type="text"
                  value={nannyPageData.rightForYou.titlePrefix}
                  onChange={(e) =>
                    updateNannyPage({
                      rightForYou: {
                        ...nannyPageData.rightForYou,
                        titlePrefix: e.target.value,
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-stone-600 mb-1">
                  Title Italic Highlight
                </label>
                <input
                  type="text"
                  value={nannyPageData.rightForYou.titleHighlight}
                  onChange={(e) =>
                    updateNannyPage({
                      rightForYou: {
                        ...nannyPageData.rightForYou,
                        titleHighlight: e.target.value,
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-stone-600 mb-1">
                Paragraph Description
              </label>
              <textarea
                rows={2}
                value={nannyPageData.rightForYou.description}
                onChange={(e) =>
                  updateNannyPage({
                    rightForYou: {
                      ...nannyPageData.rightForYou,
                      description: e.target.value,
                    },
                  })
                }
                className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-stone-600 mb-1">
                  List Intro Line
                </label>
                <input
                  type="text"
                  value={nannyPageData.rightForYou.introLabel}
                  onChange={(e) =>
                    updateNannyPage({
                      rightForYou: {
                        ...nannyPageData.rightForYou,
                        introLabel: e.target.value,
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-stone-600 mb-1">
                  CTA Button Label
                </label>
                <input
                  type="text"
                  value={nannyPageData.rightForYou.ctaText}
                  onChange={(e) =>
                    updateNannyPage({
                      rightForYou: {
                        ...nannyPageData.rightForYou,
                        ctaText: e.target.value,
                      },
                    })
                  }
                  className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-stone-600 mb-1">
                Bullet Points (one per line)
              </label>
              <textarea
                rows={5}
                value={nannyPageData.rightForYou.bullets.join('\n')}
                onChange={(e) =>
                  updateNannyPage({
                    rightForYou: {
                      ...nannyPageData.rightForYou,
                      bullets: e.target.value.split('\n').filter(Boolean),
                    },
                  })
                }
                className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
              />
            </div>
            <ImageField
              label="Left Nanny Portrait Image"
              value={nannyPageData.rightForYou.imageSrc}
              onChange={(val) =>
                updateNannyPage({
                  rightForYou: { ...nannyPageData.rightForYou, imageSrc: val },
                })
              }
              onNotify={onNotify}
            />
          </div>
        </div>
      )}

      {/* SUBTAB 3: PACKAGES + BOOKING JOURNEY */}
      {activeSubSection === 'packages-journey' && (
        <div className="space-y-6">
          <div className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B1131]">
                Section 5 — Explore Our SCN Packages
              </h4>
              <button
                type="button"
                onClick={() => {
                  const nextNum = nannyPageData.packagesSection.packages.length + 1;
                  updateNannyPage({
                    packagesSection: {
                      ...nannyPageData.packagesSection,
                      packages: [
                        ...nannyPageData.packagesSection.packages,
                        {
                          id: `scn-pkg-${Date.now()}`,
                          name: `SCN Package ${nextNum}`,
                          included: ['Daily Baby Care', 'Maternal Care & Support'],
                          priceDisplay: '',
                          isPopular: false,
                        },
                      ],
                    },
                  });
                  notify(`Added SCN Package ${nextNum}`);
                }}
                className="px-3 py-1.5 rounded-lg bg-[#7B1131] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Package</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={nannyPageData.packagesSection.titlePrefix}
                onChange={(e) =>
                  updateNannyPage({
                    packagesSection: {
                      ...nannyPageData.packagesSection,
                      titlePrefix: e.target.value,
                    },
                  })
                }
                placeholder="Title Prefix"
                className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
              />
              <input
                type="text"
                value={nannyPageData.packagesSection.titleHighlight}
                onChange={(e) =>
                  updateNannyPage({
                    packagesSection: {
                      ...nannyPageData.packagesSection,
                      titleHighlight: e.target.value,
                    },
                  })
                }
                placeholder="Title Highlight"
                className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
              />
            </div>

            <textarea
              rows={2}
              value={nannyPageData.packagesSection.description}
              onChange={(e) =>
                updateNannyPage({
                  packagesSection: {
                    ...nannyPageData.packagesSection,
                    description: e.target.value,
                  },
                })
              }
              className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {nannyPageData.packagesSection.packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="p-3.5 rounded-xl bg-white border border-stone-200 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800">{pkg.name}</span>
                    <div className="flex items-center gap-2">
                      <label className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7B1131] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(pkg.isPopular)}
                          onChange={(e) =>
                            updateNannyPage({
                              packagesSection: {
                                ...nannyPageData.packagesSection,
                                packages: nannyPageData.packagesSection.packages.map(
                                  (item) =>
                                    item.id === pkg.id
                                      ? { ...item, isPopular: e.target.checked }
                                      : item,
                                ),
                              },
                            })
                          }
                        />
                        <span>Most Popular</span>
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          updateNannyPage({
                            packagesSection: {
                              ...nannyPageData.packagesSection,
                              packages: nannyPageData.packagesSection.packages.filter(
                                (item) => item.id !== pkg.id,
                              ),
                            },
                          })
                        }
                        className="text-red-500 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={pkg.name}
                      onChange={(e) =>
                        updateNannyPage({
                          packagesSection: {
                            ...nannyPageData.packagesSection,
                            packages: nannyPageData.packagesSection.packages.map(
                              (item) =>
                                item.id === pkg.id
                                  ? { ...item, name: e.target.value }
                                  : item,
                            ),
                          },
                        })
                      }
                      placeholder="Package Name"
                      className="px-2 py-1 text-xs border border-stone-200 rounded bg-white"
                    />
                    <input
                      type="text"
                      value={pkg.priceDisplay || ''}
                      onChange={(e) =>
                        updateNannyPage({
                          packagesSection: {
                            ...nannyPageData.packagesSection,
                            packages: nannyPageData.packagesSection.packages.map(
                              (item) =>
                                item.id === pkg.id
                                  ? { ...item, priceDisplay: e.target.value }
                                  : item,
                            ),
                          },
                        })
                      }
                      placeholder="Optional Price (e.g. ₹32,000)"
                      className="px-2 py-1 text-xs border border-stone-200 rounded bg-white"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={pkg.included.join('\n')}
                    onChange={(e) =>
                      updateNannyPage({
                        packagesSection: {
                          ...nannyPageData.packagesSection,
                          packages: nannyPageData.packagesSection.packages.map((item) =>
                            item.id === pkg.id
                              ? {
                                  ...item,
                                  included: e.target.value.split('\n').filter(Boolean),
                                }
                              : item,
                          ),
                        },
                      })
                    }
                    placeholder="Included items (one per line)"
                    className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B1131]">
              Section 6 — Your SCN Booking Journey (5 Steps)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                value={nannyPageData.journeySection.titlePrefix}
                onChange={(e) =>
                  updateNannyPage({
                    journeySection: {
                      ...nannyPageData.journeySection,
                      titlePrefix: e.target.value,
                    },
                  })
                }
                placeholder="Title Prefix"
                className="px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
              />
              <input
                type="text"
                value={nannyPageData.journeySection.titleHighlight}
                onChange={(e) =>
                  updateNannyPage({
                    journeySection: {
                      ...nannyPageData.journeySection,
                      titleHighlight: e.target.value,
                    },
                  })
                }
                placeholder="Title Highlight"
                className="px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
              />
              <input
                type="text"
                value={nannyPageData.journeySection.ctaText}
                onChange={(e) =>
                  updateNannyPage({
                    journeySection: {
                      ...nannyPageData.journeySection,
                      ctaText: e.target.value,
                    },
                  })
                }
                placeholder="CTA Button Text"
                className="px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
              />
            </div>
            <textarea
              rows={2}
              value={nannyPageData.journeySection.description}
              onChange={(e) =>
                updateNannyPage({
                  journeySection: {
                    ...nannyPageData.journeySection,
                    description: e.target.value,
                  },
                })
              }
              className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {nannyPageData.journeySection.steps.map((step) => (
                <div
                  key={step.id}
                  className="p-3 rounded-xl bg-white border border-stone-200 space-y-2"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={step.stepNumber}
                      onChange={(e) =>
                        updateNannyPage({
                          journeySection: {
                            ...nannyPageData.journeySection,
                            steps: nannyPageData.journeySection.steps.map((s) =>
                              s.id === step.id ? { ...s, stepNumber: e.target.value } : s,
                            ),
                          },
                        })
                      }
                      className="px-2 py-1 text-xs font-bold border border-stone-200 rounded bg-white"
                    />
                    <input
                      type="text"
                      value={step.title}
                      onChange={(e) =>
                        updateNannyPage({
                          journeySection: {
                            ...nannyPageData.journeySection,
                            steps: nannyPageData.journeySection.steps.map((s) =>
                              s.id === step.id ? { ...s, title: e.target.value } : s,
                            ),
                          },
                        })
                      }
                      className="px-2 py-1 text-xs font-bold border border-stone-200 rounded bg-white"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={step.description}
                    onChange={(e) =>
                      updateNannyPage({
                        journeySection: {
                          ...nannyPageData.journeySection,
                          steps: nannyPageData.journeySection.steps.map((s) =>
                            s.id === step.id ? { ...s, description: e.target.value } : s,
                          ),
                        },
                      })
                    }
                    className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 4: FAQ, RELATED CARDS, TESTIMONIALS, STARTER PACK */}
      {activeSubSection === 'faq-related-other' && (
        <div className="space-y-6">
          {/* FAQ Editor */}
          <div className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B1131]">
                Section 7 — Quick Answers Before You Book (FAQs)
              </h4>
              <button
                type="button"
                onClick={() => {
                  updateNannyPage({
                    faqSection: {
                      ...nannyPageData.faqSection,
                      faqs: [
                        ...nannyPageData.faqSection.faqs,
                        {
                          id: `nanny-faq-${Date.now()}`,
                          q: 'New Confinement Nanny Question',
                          a: 'Enter answer here...',
                        },
                      ],
                    },
                  });
                  notify('Added new Nanny FAQ');
                }}
                className="px-3 py-1.5 rounded-lg bg-[#7B1131] text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Question</span>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={nannyPageData.faqSection.titlePrefix}
                onChange={(e) =>
                  updateNannyPage({
                    faqSection: {
                      ...nannyPageData.faqSection,
                      titlePrefix: e.target.value,
                    },
                  })
                }
                className="px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
              />
              <input
                type="text"
                value={nannyPageData.faqSection.titleHighlight}
                onChange={(e) =>
                  updateNannyPage({
                    faqSection: {
                      ...nannyPageData.faqSection,
                      titleHighlight: e.target.value,
                    },
                  })
                }
                className="px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
              />
            </div>

            <div className="space-y-3">
              {nannyPageData.faqSection.faqs.map((faq, idx) => (
                <div
                  key={faq.id}
                  className="p-3 rounded-xl bg-white border border-stone-200 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold text-[#7B1131]">
                      Q{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateNannyPage({
                          faqSection: {
                            ...nannyPageData.faqSection,
                            faqs: nannyPageData.faqSection.faqs.filter(
                              (f) => f.id !== faq.id,
                            ),
                          },
                        })
                      }
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={faq.q}
                    onChange={(e) =>
                      updateNannyPage({
                        faqSection: {
                          ...nannyPageData.faqSection,
                          faqs: nannyPageData.faqSection.faqs.map((f) =>
                            f.id === faq.id ? { ...f, q: e.target.value } : f,
                          ),
                        },
                      })
                    }
                    className="w-full px-2.5 py-1.5 text-xs font-bold border border-stone-200 rounded bg-white"
                  />
                  <textarea
                    rows={2}
                    value={faq.a}
                    onChange={(e) =>
                      updateNannyPage({
                        faqSection: {
                          ...nannyPageData.faqSection,
                          faqs: nannyPageData.faqSection.faqs.map((f) =>
                            f.id === faq.id ? { ...f, a: e.target.value } : f,
                          ),
                        },
                      })
                    }
                    className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Related Services & Classes Cards */}
          <div className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B1131]">
              Section 8 — Explore Related Services &amp; Classes (4 Cards)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                value={nannyPageData.relatedSection.titlePrefix}
                onChange={(e) =>
                  updateNannyPage({
                    relatedSection: {
                      ...nannyPageData.relatedSection,
                      titlePrefix: e.target.value,
                    },
                  })
                }
                className="px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
              />
              <input
                type="text"
                value={nannyPageData.relatedSection.titleHighlight}
                onChange={(e) =>
                  updateNannyPage({
                    relatedSection: {
                      ...nannyPageData.relatedSection,
                      titleHighlight: e.target.value,
                    },
                  })
                }
                className="px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
              />
            </div>
            <textarea
              rows={2}
              value={nannyPageData.relatedSection.description}
              onChange={(e) =>
                updateNannyPage({
                  relatedSection: {
                    ...nannyPageData.relatedSection,
                    description: e.target.value,
                  },
                })
              }
              className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {nannyPageData.relatedSection.cards.map((card, idx) => (
                <div
                  key={card.id}
                  className="p-3 rounded-xl bg-white border border-stone-200 space-y-2.5"
                >
                  <span className="text-[11px] font-bold text-[#7B1131]">
                    Related Card {idx + 1}
                  </span>
                  <input
                    type="text"
                    value={card.title}
                    onChange={(e) =>
                      updateNannyPage({
                        relatedSection: {
                          ...nannyPageData.relatedSection,
                          cards: nannyPageData.relatedSection.cards.map((c) =>
                            c.id === card.id ? { ...c, title: e.target.value } : c,
                          ),
                        },
                      })
                    }
                    className="w-full px-2.5 py-1.5 text-xs font-bold border border-stone-200 rounded bg-white"
                  />
                  <textarea
                    rows={2}
                    value={card.description}
                    onChange={(e) =>
                      updateNannyPage({
                        relatedSection: {
                          ...nannyPageData.relatedSection,
                          cards: nannyPageData.relatedSection.cards.map((c) =>
                            c.id === card.id
                              ? { ...c, description: e.target.value }
                              : c,
                          ),
                        },
                      })
                    }
                    className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={card.actionText}
                      onChange={(e) =>
                        updateNannyPage({
                          relatedSection: {
                            ...nannyPageData.relatedSection,
                            cards: nannyPageData.relatedSection.cards.map((c) =>
                              c.id === card.id
                                ? { ...c, actionText: e.target.value }
                                : c,
                            ),
                          },
                        })
                      }
                      placeholder="Button Text"
                      className="px-2 py-1 text-xs border border-stone-200 rounded bg-white"
                    />
                    <input
                      type="text"
                      value={card.linkHref}
                      onChange={(e) =>
                        updateNannyPage({
                          relatedSection: {
                            ...nannyPageData.relatedSection,
                            cards: nannyPageData.relatedSection.cards.map((c) =>
                              c.id === card.id
                                ? { ...c, linkHref: e.target.value }
                                : c,
                            ),
                          },
                        })
                      }
                      placeholder="Route URL"
                      className="px-2 py-1 text-xs border border-stone-200 rounded bg-white"
                    />
                  </div>
                  <ImageField
                    label="Card Thumbnail"
                    value={card.imgSrc}
                    onChange={(val) =>
                      updateNannyPage({
                        relatedSection: {
                          ...nannyPageData.relatedSection,
                          cards: nannyPageData.relatedSection.cards.map((c) =>
                            c.id === card.id ? { ...c, imgSrc: val } : c,
                          ),
                        },
                      })
                    }
                    onNotify={onNotify}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Testimonials & Starter Pack Copy */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B1131]">
                  Section 9 — Testimonials Heading
                </h4>
                {onJumpToTestimonials && (
                  <button
                    type="button"
                    onClick={onJumpToTestimonials}
                    className="text-[11px] font-bold text-[#7B1131] underline cursor-pointer inline-flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>Edit Video Stories</span>
                  </button>
                )}
              </div>
              <input
                type="text"
                value={nannyPageData.testimonialsSection.titlePrefix}
                onChange={(e) =>
                  updateNannyPage({
                    testimonialsSection: {
                      ...nannyPageData.testimonialsSection,
                      titlePrefix: e.target.value,
                    },
                  })
                }
                className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
              />
              <input
                type="text"
                value={nannyPageData.testimonialsSection.titleHighlight}
                onChange={(e) =>
                  updateNannyPage({
                    testimonialsSection: {
                      ...nannyPageData.testimonialsSection,
                      titleHighlight: e.target.value,
                    },
                  })
                }
                className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
              />
              <textarea
                rows={2}
                value={nannyPageData.testimonialsSection.subtitle}
                onChange={(e) =>
                  updateNannyPage({
                    testimonialsSection: {
                      ...nannyPageData.testimonialsSection,
                      subtitle: e.target.value,
                    },
                  })
                }
                className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
              />
            </div>

            <div className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#7B1131]">
                Section 10 — Starter Pack Copy
              </h4>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={nannyPageData.resourceSection.titlePrefix}
                  onChange={(e) =>
                    updateNannyPage({
                      resourceSection: {
                        ...nannyPageData.resourceSection,
                        titlePrefix: e.target.value,
                      },
                    })
                  }
                  className="px-2 py-1 text-xs border border-stone-200 rounded bg-white"
                />
                <input
                  type="text"
                  value={nannyPageData.resourceSection.titleHighlight}
                  onChange={(e) =>
                    updateNannyPage({
                      resourceSection: {
                        ...nannyPageData.resourceSection,
                        titleHighlight: e.target.value,
                      },
                    })
                  }
                  className="px-2 py-1 text-xs border border-stone-200 rounded bg-white"
                />
              </div>
              <textarea
                rows={2}
                value={nannyPageData.resourceSection.subtitle}
                onChange={(e) =>
                  updateNannyPage({
                    resourceSection: {
                      ...nannyPageData.resourceSection,
                      subtitle: e.target.value,
                    },
                  })
                }
                className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
              />
              <input
                type="text"
                value={nannyPageData.resourceSection.bundleTitle}
                onChange={(e) =>
                  updateNannyPage({
                    resourceSection: {
                      ...nannyPageData.resourceSection,
                      bundleTitle: e.target.value,
                    },
                  })
                }
                className="w-full px-2.5 py-1.5 text-xs font-bold border border-stone-200 rounded bg-white"
              />
              <textarea
                rows={2}
                value={nannyPageData.resourceSection.bundleDescription}
                onChange={(e) =>
                  updateNannyPage({
                    resourceSection: {
                      ...nannyPageData.resourceSection,
                      bundleDescription: e.target.value,
                    },
                  })
                }
                className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
              />
              <input
                type="text"
                value={nannyPageData.resourceSection.formTitle}
                onChange={(e) =>
                  updateNannyPage({
                    resourceSection: {
                      ...nannyPageData.resourceSection,
                      formTitle: e.target.value,
                    },
                  })
                }
                className="w-full px-2.5 py-1.5 text-xs font-bold border border-stone-200 rounded bg-white"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

