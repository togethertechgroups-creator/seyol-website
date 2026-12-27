'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  Globe, Home, Layers, Video, Image as ImageIcon, 
  Sparkles, Plus, Trash2, Upload, Check,
  ExternalLink, RotateCcw,
  GraduationCap, ShoppingBag, Briefcase, BookOpen,
  RefreshCw, AlertTriangle, Heart, ChevronUp, ChevronDown
} from 'lucide-react';
import {
  useCmsContent,
  type ExploreClassItem,
  type PopularClassItem,
  type HerStoryFounderItem,
  type FamilyStoryItem,
} from '../../context/CmsDynamicContext';
import { useAdminData, extractYouTubeId } from '../../context/AdminDataContext';
import { CustomSelect } from '../ui/CustomSelect';
import { type Product } from '../../types';
import { AdminNannyCmsEditor } from './AdminNannyCmsEditor';

interface AdminDynamicCmsProps {
  onNotify?: (msg: string) => void;
}

// Client-side canvas image compressor (resizes to max 900x900px and compact JPEG)
function compressImage(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = document.createElement('img');
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;
        const maxDimension = 900;

        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(event.target?.result as string);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        let dataUrl = canvas.toDataURL('image/jpeg', 0.74);
        if (dataUrl.length > 220 * 1024) {
          dataUrl = canvas.toDataURL('image/jpeg', 0.58);
        }
        resolve(dataUrl);
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
}

// Media Upload Input Component with Preview, File Picker, and URL field
interface MediaInputProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  type?: 'image' | 'video';
  placeholder?: string;
  onNotify?: (msg: string) => void;
}

const MediaInput: React.FC<MediaInputProps> = ({
  label,
  value,
  onChange,
  type = 'image',
  placeholder = 'Paste image URL or upload file below...',
  onNotify,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    try {
      if (type === 'image') {
        const compressed = await compressImage(file);
        onChange(compressed);
        if (onNotify) onNotify(`Uploaded & optimized image: ${file.name}`);
      } else {
        if (file.size > 25 * 1024 * 1024) {
          alert('Video file is larger than 25MB. For optimal performance, please use a YouTube/CDN URL or compress the video.');
        }
        const reader = new FileReader();
        reader.onload = () => {
          onChange(reader.result as string);
          if (onNotify) onNotify(`Uploaded video: ${file.name}`);
        };
        reader.readAsDataURL(file);
      }
    } catch (err: any) {
      alert(`Error loading file: ${err.message}`);
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const isVideo = type === 'video';
  const isDirectVideo = value && (value.startsWith('data:video') || value.endsWith('.mp4') || value.endsWith('.webm'));
  const isYoutube = value && (value.includes('youtube.com') || value.includes('youtu.be') || (value.length === 11 && !value.includes('/')));

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="block text-xs font-bold text-stone-700">{label}</label>
        {value && (
          <button
            type="button"
            onClick={() => onChange('')}
            className="text-[11px] text-red-600 hover:text-red-700 font-semibold flex items-center space-x-1 cursor-pointer"
          >
            <Trash2 className="w-3 h-3" />
            <span>Remove</span>
          </button>
        )}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 min-w-0 px-3 py-2 text-xs border border-stone-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-[#7B1131] bg-white"
        />
        <input
          ref={fileInputRef}
          type="file"
          accept={isVideo ? 'video/*' : 'image/*'}
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isProcessing}
          className="px-3 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-semibold flex items-center space-x-1.5 shrink-0 transition-colors border border-stone-200 cursor-pointer"
        >
          {isProcessing ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-[#7B1131]" />
          ) : (
            <Upload className="w-3.5 h-3.5 text-stone-600" />
          )}
          <span>{isProcessing ? 'Processing...' : 'Upload File'}</span>
        </button>
      </div>

      {/* Live Media Preview Box */}
      {value && (
        <div className="mt-2 relative rounded-xl overflow-hidden border border-stone-200 bg-stone-50 w-full group">
          {isVideo ? (
            isDirectVideo ? (
              <video src={value} controls className="w-full max-h-48 object-contain bg-black" />
            ) : isYoutube ? (
              <div className="aspect-video w-full max-h-56">
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${extractYouTubeId(value) || value}`}
                  className="w-full h-full"
                  title="Video Preview"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="p-3 text-[11px] text-stone-600 truncate font-mono">
                Video URL: {value}
              </div>
            )
          ) : (
            <div className="relative w-full h-44 bg-stone-100 flex items-center justify-center overflow-hidden">
              <img
                src={value}
                alt="Preview"
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/logo.png';
                }}
              />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export const AdminDynamicCms: React.FC<AdminDynamicCmsProps> = ({ onNotify }) => {
  const {
    shopByRoutineData,
    updateShopByRoutine,
    servicesChooseStageData,
    updateServicesChooseStage,
    servicesExploreData,
    updateServicesExplore,
    servicesPopularWaysData,
    updateServicesPopularWays,
    classesExploreData,
    updateClassesExplore,
    classesPopularData,
    updateClassesPopular,
    productsCatalogData,
    updateProductsCatalog,
    productsFavouritesData,
    updateProductsFavourites,
    careersLearnGrowData,
    updateCareersLearnGrow,
    resourcesChooseStageData,
    updateResourcesChooseStage,
    resourcesMostPopularData,
    updateResourcesMostPopular,
    resourcesDigitalData,
    updateResourcesDigital,
    resourcesBundlesData,
    updateResourcesBundles,
    resourcesVideoLibraryData,
    updateResourcesVideoLibrary,
    resourcesFreeLearningData,
    updateResourcesFreeLearning,
    herStoryFounderData,
    updateHerStoryFounder,
    herStoryFamiliesData,
    updateHerStoryFamilies,
    prenatalFaqData,
    updatePrenatalFaq,
    resetPrenatalFaq,
    doulaFaqData,
    updateDoulaFaq,
    resetDoulaFaq,
    infantFaqData,
    updateInfantFaq,
    resetInfantFaq,
    comboPackagesData,
    updateComboPackages,
    resetComboPackages,
    comboFaqData,
    updateComboFaq,
    resetComboFaq,
    lactationFaqData,
    updateLactationFaq,
    resetLactationFaq,
    consultationFaqData,
    updateConsultationFaq,
    resetConsultationFaq,
    careerFaqData,
    updateCareerFaq,
    resetCareerFaq,
    resourcesFaqData,
    updateResourcesFaq,
    resetResourcesFaq,
    classesFaqData,
    updateClassesFaq,
    resetClassesFaq,
    babyMassageClassFaqData,
    updateBabyMassageClassFaq,
    resetBabyMassageClassFaq,
    newbornCareClassFaqData,
    updateNewbornCareClassFaq,
    resetNewbornCareClassFaq,
    postpartumClassFaqData,
    updatePostpartumClassFaq,
    resetPostpartumClassFaq,
    birthPrepClassFaqData,
    updateBirthPrepClassFaq,
    resetBirthPrepClassFaq,
    breastfeedingClassFaqData,
    updateBreastfeedingClassFaq,
    resetBreastfeedingClassFaq,
    prenatalMovementClassFaqData,
    updatePrenatalMovementClassFaq,
    resetPrenatalMovementClassFaq,
    nutritionClassFaqData,
    updateNutritionClassFaq,
    resetNutritionClassFaq,
    familyHelperClassFaqData,
    updateFamilyHelperClassFaq,
    resetFamilyHelperClassFaq,
    newbornPackageFaqData,
    updateNewbornPackageFaq,
    resetNewbornPackageFaq,
    birthPostpartumPackageFaqData,
    updateBirthPostpartumPackageFaq,
    resetBirthPostpartumPackageFaq,
    premiumPackageFaqData,
    updatePremiumPackageFaq,
    resetPremiumPackageFaq,
    resetAllCmsToDefault,
  } = useCmsContent();

  const {
    homeSettings,
    updateHomeSettings,
    products,
    addProduct,
    updateProduct,
    deleteProduct,
    testimonials,
    addTestimonial,
    updateTestimonial,
    deleteTestimonial,
    whyTrustVideos,
    addWhyTrustVideo,
    updateWhyTrustVideo,
    deleteWhyTrustVideo,
  } = useAdminData();

  type PageTab = 'home' | 'services' | 'classes' | 'products' | 'careers' | 'resources' | 'her-story';
  const [activePage, setActivePage] = useState<PageTab>('home');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  // Founder Narrative & Brand Story State
  const [founderForm, setFounderForm] = useState({
    founderStoryImage: homeSettings?.founderStoryImage || '',
    founderName: homeSettings?.founderName || 'Founder, SEYOL',
    founderTitle: homeSettings?.founderTitle || 'Founder, SEYOL',
    founderSubtitle: homeSettings?.founderSubtitle || 'Certified Birth & Postpartum Doula · Childbirth Educator',
    mothersSupported: homeSettings?.mothersSupported || '2,400+',
    familiesSupported: homeSettings?.familiesSupported || '1,800+',
  });

  useEffect(() => {
    if (homeSettings) {
      setFounderForm({
        founderStoryImage: homeSettings.founderStoryImage || '',
        founderName: homeSettings.founderName || 'Founder, SEYOL',
        founderTitle: homeSettings.founderTitle || 'Founder, SEYOL',
        founderSubtitle: homeSettings.founderSubtitle || 'Certified Birth & Postpartum Doula · Childbirth Educator',
        mothersSupported: homeSettings.mothersSupported || '2,400+',
        familiesSupported: homeSettings.familiesSupported || '1,800+',
      });
    }
  }, [homeSettings]);

  const handleSaveFounder = (e: React.FormEvent) => {
    e.preventDefault();
    updateHomeSettings(founderForm);
    notify('Founder Narrative & Brand Story saved successfully');
  };

  const notify = (msg: string) => {
    if (onNotify) onNotify(msg);
  };

  // Highlight & scroll newly added cards into view across tabs
  const [recentlyAddedItemId, setRecentlyAddedItemId] = useState<string | null>(null);

  useEffect(() => {
    if (!recentlyAddedItemId) return;
    const scrollTimer = setTimeout(() => {
      const cardEl = document.querySelector(`[data-cms-item-id="${recentlyAddedItemId}"]`);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const titleInput = cardEl.querySelector<HTMLInputElement>('input[data-cms-title-input="true"]');
        titleInput?.focus();
      }
    }, 80);
    const clearTimer = setTimeout(() => setRecentlyAddedItemId(null), 2600);
    return () => {
      clearTimeout(scrollTimer);
      clearTimeout(clearTimer);
    };
  }, [recentlyAddedItemId]);

  const buildCustomSlug = (title: string, fallbackId: string) => {
    const clean = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
    const suffix = fallbackId.split('-').pop() || 'new';
    return clean ? `${clean}-${suffix}` : fallbackId;
  };

  const addExploreClass = () => {
    const timestamp = Date.now();
    const id = `class-custom-${timestamp}`;
    const newClass: ExploreClassItem = {
      id,
      slug: `new-seyol-class-${timestamp}`,
      title: 'New SEYOL Class',
      type: 'class',
      badge: 'New Workshop',
      whoItIsFor: 'Expectant parents and families looking for practical hands-on care guidance.',
      duration: '2.0 Hours',
      mode: 'Live Interactive Online & In-Person Studio',
      modeShort: 'Studio & Online',
      highlights: [
        'Guided practical demonstration with certified SEYOL educators',
        'Partner participation and live Q&A included',
        'Take-home digital reference checklist & care guide',
      ],
      image: '/images/training-maternity-support.jpg',
      pricing: 1500,
      currency: 'INR',
      priceNote: 'Couple Pass',
      stages: ['pregnancy', 'newborn'],
    };
    updateClassesExplore({
      classes: [...classesExploreData.classes, newClass],
    });
    setRecentlyAddedItemId(id);
    notify('Added new class to Explore Our Classes');
  };

  const updateExploreClassItem = (index: number, patch: Partial<ExploreClassItem>) => {
    const nextClasses = classesExploreData.classes.map((item, idx) => {
      if (idx !== index) return item;
      const updated = { ...item, ...patch };
      if (patch.title !== undefined && item.id.startsWith('class-custom-')) {
        updated.slug = buildCustomSlug(patch.title, item.id);
      }
      return updated;
    });
    updateClassesExplore({ classes: nextClasses });
  };

  const removeExploreClassItem = (index: number) => {
    updateClassesExplore({
      classes: classesExploreData.classes.filter((_, idx) => idx !== index),
    });
    notify('Class removed from Explore Our Classes');
  };

  const addPopularClass = () => {
    const timestamp = Date.now();
    const id = `popular-custom-${timestamp}`;
    const newClass: PopularClassItem = {
      id,
      slug: `new-popular-class-${timestamp}`,
      title: 'New Popular Class',
      tagline: 'Hands-on interactive parent session combining traditional Indian care with modern confidence.',
      whoItIsFor: 'Expectant parents and new families preparing for birth, postpartum, or newborn care.',
      image: '/images/training-newborn-care.jpg',
      duration: '2.5 Hours',
      mode: 'Live Interactive Online & Studio',
      modeShort: 'Studio & Online',
      pricing: 1800,
      priceNote: 'Couple Pass • Partner Admitted Free',
      rating: '5.0/5 Rating',
      graduatesCount: 'New Cohort Open',
      highlights: [
        'Step-by-step guided hands-on techniques for mothers and partners',
        'Practical Q&A with SEYOL certified educators and doulas',
        'Printable reference cards & take-home routine guide',
      ],
    };
    updateClassesPopular({
      classes: [...classesPopularData.classes, newClass],
    });
    setRecentlyAddedItemId(id);
    notify('Added new class to Popular Classes Parents Start With');
  };

  const updatePopularClassItem = (index: number, patch: Partial<PopularClassItem>) => {
    const nextClasses = classesPopularData.classes.map((item, idx) => {
      if (idx !== index) return item;
      const updated = { ...item, ...patch };
      if (patch.title !== undefined && item.id.startsWith('popular-custom-')) {
        updated.slug = buildCustomSlug(patch.title, item.id);
      }
      return updated;
    });
    updateClassesPopular({ classes: nextClasses });
  };

  const removePopularClassItem = (index: number) => {
    updateClassesPopular({
      classes: classesPopularData.classes.filter((_, idx) => idx !== index),
    });
    notify('Class removed from Popular Classes Parents Start With');
  };

  const handleAddCatalogProduct = () => {
    const timestamp = Date.now();
    const id = `product-custom-${timestamp}`;
    const newProduct: Product = {
      id,
      slug: `new-seyol-product-${timestamp}`,
      title: 'New SEY Care Formulation',
      subtitle: 'Traditional Cold-Pressed Botanical Care',
      category: 'baby-massage',
      stages: ['newborn', 'postpartum'],
      volume: '200 ml',
      price: 680,
      currency: 'INR',
      rating: 5.0,
      reviewCount: 28,
      isBestseller: false,
      isHerbalHeritage: true,
      badge: 'New Launch',
      shortDescription: 'Small-batch herbal formulation crafted for gentle daily mother and baby care.',
      fullDescription: 'Small-batch herbal formulation crafted with traditional botanical ingredients for gentle daily mother and baby care.',
      image: '/images/soothing-baby-massage-oil.png',
      keyBenefits: [
        '100% pure traditional botanical ingredients',
        'Dermatologically gentle for sensitive mother & newborn skin',
      ],
      heroIngredients: [
        { name: 'Cold-Pressed Botanicals', traditionalRole: 'Nourishes and protects delicate skin barrier' },
      ],
      usageRitual: [
        'Warm a small amount between clean palms before gentle application.',
        'Use daily as part of your calming care routine.',
      ],
      safetyCertifications: ['100% Chemical-Free & Paraben-Free', 'AYUSH Certified Traditional Formula'],
      tags: ['100% Pure', 'Traditional Care'],
    };
    addProduct(newProduct);
    setRecentlyAddedItemId(id);
    notify('Added new product to Shop SEY by SEYOL');
  };

  const handleUpdateCatalogProduct = (prod: Product, patch: Partial<Product>) => {
    const nextPatch = { ...patch };
    if (patch.title !== undefined && prod.id.startsWith('product-custom-')) {
      nextPatch.slug = buildCustomSlug(patch.title, prod.id);
    }
    updateProduct(prod.id, nextPatch);
  };

  const handleRemoveCatalogProduct = (prod: Product) => {
    deleteProduct(prod.id);
    notify(`Removed "${prod.title}" from Shop SEY by SEYOL`);
  };

  const updateFounderCard = (index: number, patch: Partial<HerStoryFounderItem>) => {
    updateHerStoryFounder((prev) => ({
      ...prev,
      items: prev.items.map((item, idx) => (idx === index ? { ...item, ...patch } : item)),
    }));
  };

  const addFamilyStory = () => {
    const id = `family-custom-${Date.now()}`;
    const newStory: FamilyStoryItem = {
      id,
      tag: 'Postpartum & Family Care',
      quote: 'Share a heartfelt review or experience from a family SEYOL has walked with.',
      author: '',
      rating: 5,
      image: '/assets4/stories image.jpg',
    };
    updateHerStoryFamilies((prev) => ({
      ...prev,
      stories: [...prev.stories, newStory],
    }));
    setRecentlyAddedItemId(id);
    notify('Added new family review to Families We Have Walked With');
  };

  const updateFamilyStory = (index: number, patch: Partial<FamilyStoryItem>) => {
    updateHerStoryFamilies((prev) => ({
      ...prev,
      stories: prev.stories.map((story, idx) => (idx === index ? { ...story, ...patch } : story)),
    }));
  };

  const removeFamilyStory = (index: number) => {
    updateHerStoryFamilies((prev) => ({
      ...prev,
      stories: prev.stories.filter((_, idx) => idx !== index),
    }));
    notify('Family review removed from Families We Have Walked With');
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-200 gap-3">
        <div>
          <h1 className="font-heading text-2xl sm:text-3xl font-bold text-stone-900">
            CMS Portal
          </h1>
          <p className="text-xs text-stone-600 mt-0.5">
            Manage images, videos, thumbnails, pricing, titles, and descriptions across all 7 core website sections.
          </p>
        </div>

        <div className="flex items-center space-x-2 shrink-0">
          <button
            type="button"
            onClick={() => setShowResetConfirm(true)}
            className="px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold flex items-center space-x-1.5 transition-colors border border-stone-200 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-stone-500" />
            <span>Reset Defaults</span>
          </button>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-[#7B1131] hover:bg-[#600D26] text-white text-xs font-bold transition-all shadow-xs"
          >
            <Globe className="w-3.5 h-3.5 text-[#C89D4B]" />
            <span>View Live Site</span>
            <ExternalLink className="w-3 h-3 ml-0.5 text-white/80" />
          </a>
        </div>
      </div>

      {/* Primary Page Navigation (Locked / Sticky on Scroll) */}
      <div className="sticky top-2 sm:top-3 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border border-stone-200/90 p-1.5 rounded-2xl shadow-[0_8px_24px_-8px_rgba(45,36,34,0.16)]">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth">
          {[
            { id: 'home', label: 'Start Here', icon: Home },
            { id: 'services', label: 'Services', icon: Layers },
            { id: 'classes', label: 'Classes', icon: GraduationCap },
            { id: 'products', label: 'Products', icon: ShoppingBag },
            { id: 'careers', label: 'Career & Training', icon: Briefcase },
            { id: 'resources', label: 'Resources', icon: BookOpen },
            { id: 'her-story', label: 'Our Story', icon: Heart },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activePage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActivePage(tab.id as PageTab);
                  if (typeof window !== 'undefined' && window.scrollY > 120) {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm transition-all flex items-center space-x-2 shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#7B1131] text-white shadow-xs font-bold'
                    : 'text-stone-700 hover:text-stone-950 hover:bg-stone-200/60 font-semibold'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#C89D4B]' : 'text-stone-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 1. START HERE (HOME PAGE) CMS */}
      {/* ========================================================================= */}
      {activePage === 'home' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Section A: Start Here - Shop by Routine */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="pb-4 border-b border-stone-100">
              <h3 className="font-heading text-lg font-bold text-stone-900">
                Start Here – Shop by Routine
              </h3>
            </div>

            {/* Routine Categories (Baby Care & Mother Recovery) */}
            <div className="space-y-4">
              {shopByRoutineData.categories.map((category, cIdx) => (
                <div key={category.id} className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-stone-200">
                    <h4 className="text-sm font-bold text-[#7B1131]">
                      {category.title}
                    </h4>
                    <span className="text-[11px] text-stone-500 font-semibold">
                      {category.products.length} Products
                    </span>
                  </div>

                  {/* Products in this category */}
                  <div className="space-y-3 pt-1">
                    <div className="flex items-center justify-end">
                      <button
                        type="button"
                        onClick={() => {
                          const newProduct = {
                            id: `custom-prod-${Date.now()}`,
                            name: 'New Care Essential',
                            shortBenefit: 'Traditional herbal and therapeutic care product.',
                            keyBenefit: 'Gentle Pure Care',
                            categoryTag: 'Daily Routine',
                            price: '₹550',
                            numericPrice: 550,
                            volume: '150 ml',
                            image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800',
                            link: '/products',
                            rating: 5,
                            reviewCount: 42,
                          };
                          const newCats = [...shopByRoutineData.categories];
                          newCats[cIdx] = {
                            ...newCats[cIdx],
                            products: [...newCats[cIdx].products, newProduct],
                          };
                          updateShopByRoutine({ categories: newCats });
                          notify('Product added to routine');
                        }}
                        className="text-[11px] text-[#7B1131] hover:underline font-bold flex items-center space-x-1 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add Product</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {category.products.map((prod, pIdx) => (
                        <div key={prod.id || pIdx} className="p-3 bg-white border border-stone-200 rounded-xl space-y-3">
                          <div className="flex items-start justify-between">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-stone-100 text-stone-600">
                              Product #{pIdx + 1}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                const newCats = [...shopByRoutineData.categories];
                                newCats[cIdx].products = newCats[cIdx].products.filter((_, idx) => idx !== pIdx);
                                updateShopByRoutine({ categories: newCats });
                                notify('Product removed');
                              }}
                              className="text-red-500 hover:text-red-700 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <MediaInput
                            label="Product Image"
                            value={prod.image}
                            onChange={(val) => {
                              const newCats = [...shopByRoutineData.categories];
                              newCats[cIdx].products[pIdx].image = val;
                              updateShopByRoutine({ categories: newCats });
                            }}
                            onNotify={notify}
                          />

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[10px] font-bold text-stone-600">Product Name</label>
                              <input
                                type="text"
                                value={prod.name}
                                onChange={(e) => {
                                  const newCats = [...shopByRoutineData.categories];
                                  newCats[cIdx].products[pIdx].name = e.target.value;
                                  updateShopByRoutine({ categories: newCats });
                                }}
                                className="w-full px-2 py-1 text-xs border border-stone-200 rounded"
                              />
                            </div>
                            <div>
                              <label className="block text-[10px] font-bold text-stone-600">Price</label>
                              <input
                                type="text"
                                value={prod.price}
                                onChange={(e) => {
                                  const newCats = [...shopByRoutineData.categories];
                                  newCats[cIdx].products[pIdx].price = e.target.value;
                                  updateShopByRoutine({ categories: newCats });
                                }}
                                className="w-full px-2 py-1 text-xs border border-stone-200 rounded"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="block text-[10px] font-bold text-stone-600">Short Benefit / Description</label>
                            <input
                              type="text"
                              value={prod.shortBenefit}
                              onChange={(e) => {
                                const newCats = [...shopByRoutineData.categories];
                                newCats[cIdx].products[pIdx].shortBenefit = e.target.value;
                                updateShopByRoutine({ categories: newCats });
                              }}
                              className="w-full px-2 py-1 text-xs border border-stone-200 rounded"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Founder Narrative & Brand Story Card */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Founder Narrative &amp; Brand Story
                </h3>
              </div>

              <button
                type="button"
                onClick={handleSaveFounder}
                className="px-4 py-2 rounded-xl bg-[#7B1131] hover:bg-[#5E0C24] text-white text-xs font-bold transition-all shadow-xs flex items-center space-x-1.5 self-start sm:self-auto cursor-pointer"
              >
                <Check className="w-3.5 h-3.5 text-[#C89D4B]" />
                <span>Save Founder Story</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
              {/* Photo Upload & Preview */}
              <div className="space-y-3">
                <MediaInput
                  label="Founder Portrait Photo"
                  value={founderForm.founderStoryImage || '/images/founder-jemma-francis.jpg'}
                  onChange={(val) => setFounderForm({ ...founderForm, founderStoryImage: val })}
                  onNotify={notify}
                />
              </div>

              {/* Founder Copy Details */}
              <div className="lg:col-span-2 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                      Founder Full Name
                    </label>
                    <input
                      type="text"
                      value={founderForm.founderName}
                      onChange={(e) => setFounderForm({ ...founderForm, founderName: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                      Professional Role Title
                    </label>
                    <input
                      type="text"
                      value={founderForm.founderTitle}
                      onChange={(e) => setFounderForm({ ...founderForm, founderTitle: e.target.value })}
                      className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                    Credentials &amp; Regional Accreditation
                  </label>
                  <input
                    type="text"
                    value={founderForm.founderSubtitle}
                    onChange={(e) => setFounderForm({ ...founderForm, founderSubtitle: e.target.value })}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
                    required
                  />
                  <p className="text-[11px] text-stone-500 mt-1">
                    E.g., Certified Birth &amp; Postpartum Doula • Singapore &amp; India
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-600 mb-1">
                      Babies Supported Counter
                    </label>
                    <input
                      type="text"
                      value={founderForm.mothersSupported}
                      onChange={(e) => setFounderForm({ ...founderForm, mothersSupported: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-stone-300 focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
                    />
                    <span className="text-[10px] text-stone-400 mt-1 block">Displayed in statistics trust bar</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-600 mb-1">
                      Families Supported Counter
                    </label>
                    <input
                      type="text"
                      value={founderForm.familiesSupported}
                      onChange={(e) => setFounderForm({ ...founderForm, familiesSupported: e.target.value })}
                      className="w-full px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-stone-300 focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
                    />
                    <span className="text-[10px] text-stone-400 mt-1 block">Displayed in homepage hero stats</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Section B: Trusted by Families at Every Stage (Videos & Thumbnails) */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Trusted by Families at Every Stage
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  addTestimonial({
                    id: `testi-${Date.now()}`,
                    author: 'New Family Testimonial',
                    stage: 'postpartum',
                    serviceOrProduct: 'Confinement & Newborn Care',
                    quote: 'SEYOL gave our family complete reassurance, gentle traditional care, and healing.',
                    detailedStory: 'SEYOL gave our family complete reassurance, gentle traditional care, and healing.',
                    location: 'Singapore',
                    rating: 5,
                    verifiedParent: true,
                    youtubeUrl: 'https://www.youtube.com/watch?v=ScMzIvxBSi4',
                    thumbnailImage: '/images/seyol-video-thumb-1.jpg',
                    videoDuration: '02:15',
                  });
                  notify('Added new family video testimonial');
                }}
                className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Family Video</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {testimonials.map((t) => (
                <div key={t.id} className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800">{t.author}</span>
                    <button
                      type="button"
                      onClick={() => {
                        deleteTestimonial(t.id);
                        notify('Testimonial removed');
                      }}
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* 1. Video Link, 2. Add Thumbnail, 3. Review */}
                  <div className="space-y-3 pt-1">
                    <MediaInput
                      label="Video Link"
                      type="video"
                      value={t.youtubeUrl || ''}
                      onChange={(val) => updateTestimonial(t.id, { youtubeUrl: val })}
                      onNotify={notify}
                    />
                    <MediaInput
                      label="Add Thumbnail"
                      type="image"
                      value={t.thumbnailImage || ''}
                      onChange={(val) => updateTestimonial(t.id, { thumbnailImage: val })}
                      onNotify={notify}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">Review</label>
                    <textarea
                      rows={2}
                      value={t.quote}
                      onChange={(e) => updateTestimonial(t.id, { quote: e.target.value })}
                      className="w-full px-2 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 2. SERVICES PAGE CMS */}
      {/* ========================================================================= */}
      {activePage === 'services' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Section A: Choose by Stage */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="pb-4 border-b border-stone-100">
              <h3 className="font-heading text-lg font-bold text-stone-900">
                Choose by Stage
              </h3>
            </div>

            {/* Stage Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {servicesChooseStageData.cards.map((card, idx) => (
                <div key={card.id} className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800">{card.title}</span>
                  </div>

                  <MediaInput
                    label="Stage Image"
                    value={card.imgSrc}
                    onChange={(val) => {
                      const newCards = [...servicesChooseStageData.cards];
                      newCards[idx].imgSrc = val;
                      updateServicesChooseStage({ cards: newCards });
                    }}
                    onNotify={notify}
                  />

                  <div className="space-y-2">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Title</label>
                      <input
                        type="text"
                        value={card.title}
                        onChange={(e) => {
                          const newCards = [...servicesChooseStageData.cards];
                          newCards[idx].title = e.target.value;
                          updateServicesChooseStage({ cards: newCards });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Services Description</label>
                      <input
                        type="text"
                        value={card.services}
                        onChange={(e) => {
                          const newCards = [...servicesChooseStageData.cards];
                          newCards[idx].services = e.target.value;
                          updateServicesChooseStage({ cards: newCards });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section B: Explore Our Services */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="pb-4 border-b border-stone-100">
              <h3 className="font-heading text-lg font-bold text-stone-900">
                Explore Our Services
              </h3>
            </div>

            {/* Services Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {servicesExploreData.services.map((svc, sIdx) => (
                <div key={svc.id} className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800">{svc.title}</span>
                  </div>

                  <MediaInput
                    label="Service Image"
                    value={svc.imgSrc}
                    onChange={(val) => {
                      const newSvcs = [...servicesExploreData.services];
                      newSvcs[sIdx].imgSrc = val;
                      updateServicesExplore({ services: newSvcs });
                    }}
                    onNotify={notify}
                  />

                  <div className="space-y-2">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Service Title</label>
                      <input
                        type="text"
                        value={svc.title}
                        onChange={(e) => {
                          const newSvcs = [...servicesExploreData.services];
                          newSvcs[sIdx].title = e.target.value;
                          updateServicesExplore({ services: newSvcs });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Summary / Description</label>
                      <textarea
                        rows={2}
                        value={svc.description}
                        onChange={(e) => {
                          const newSvcs = [...servicesExploreData.services];
                          newSvcs[sIdx].description = e.target.value;
                          updateServicesExplore({ services: newSvcs });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section C: Popular Ways Families Begin */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="pb-4 border-b border-stone-100">
              <h3 className="font-heading text-lg font-bold text-stone-900">
                Popular Ways Families Begin
              </h3>
            </div>

            {/* Packages Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {servicesPopularWaysData.services.map((svc, pIdx) => (
                <div key={svc.id} className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800">{svc.title}</span>
                    <span className="text-xs font-extrabold text-[#7B1131]">{svc.priceDisplay}</span>
                  </div>

                  <MediaInput
                    label="Service Photo"
                    value={svc.image}
                    onChange={(val) => {
                      const newWays = [...servicesPopularWaysData.services];
                      newWays[pIdx].image = val;
                      updateServicesPopularWays({ services: newWays });
                    }}
                    onNotify={notify}
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Package Title</label>
                      <input
                        type="text"
                        value={svc.title}
                        onChange={(e) => {
                          const newWays = [...servicesPopularWaysData.services];
                          newWays[pIdx].title = e.target.value;
                          updateServicesPopularWays({ services: newWays });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Price Display</label>
                      <input
                        type="text"
                        value={svc.priceDisplay}
                        onChange={(e) => {
                          const newWays = [...servicesPopularWaysData.services];
                          newWays[pIdx].priceDisplay = e.target.value;
                          updateServicesPopularWays({ services: newWays });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600">Summary</label>
                    <textarea
                      rows={2}
                      value={svc.summary}
                      onChange={(e) => {
                        const newWays = [...servicesPopularWaysData.services];
                        newWays[pIdx].summary = e.target.value;
                        updateServicesPopularWays({ services: newWays });
                      }}
                      className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section D: Why Families Trust Us (Video & Thumbnail options) */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Why Families Trust Us
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  addWhyTrustVideo({
                    id: `story-${Date.now()}`,
                    title: 'Empowered Birth & Recovery',
                    family: 'Deepika & Karthik',
                    youtubeIdOrUrl: 'https://www.youtube.com/watch?v=ScMzIvxBSi4',
                    tag: 'Care Journey',
                    thumbnailUrl: '/images/seyol-video-thumb-1.jpg',
                    quote: 'SEYOL gave us practical, calm support throughout every hour of postpartum recovery.',
                  });
                  notify('Added video story to Why Families Trust Us');
                }}
                className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Trust Video</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {whyTrustVideos.map((w) => (
                <div key={w.id} className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800">{w.family || w.title}</span>
                    <button
                      type="button"
                      onClick={() => {
                        deleteWhyTrustVideo(w.id);
                        notify('Video story removed');
                      }}
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Story Title</label>
                      <input
                        type="text"
                        value={w.title}
                        onChange={(e) => updateWhyTrustVideo(w.id, { title: e.target.value })}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Parents / Family</label>
                      <input
                        type="text"
                        value={w.family}
                        onChange={(e) => updateWhyTrustVideo(w.id, { family: e.target.value })}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-3 pt-1">
                    <MediaInput
                      label="Video Upload or URL"
                      type="video"
                      value={w.youtubeIdOrUrl}
                      onChange={(val) => updateWhyTrustVideo(w.id, { youtubeIdOrUrl: val })}
                      onNotify={notify}
                    />
                    <MediaInput
                      label="Separate Thumbnail"
                      type="image"
                      value={w.thumbnailUrl || ''}
                      onChange={(val) => updateWhyTrustVideo(w.id, { thumbnailUrl: val })}
                      onNotify={notify}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600">Mother / Family Review</label>
                    <textarea
                      rows={2}
                      value={w.quote || ''}
                      onChange={(e) => updateWhyTrustVideo(w.id, { quote: e.target.value })}
                      className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section E & F: Service Page FAQ Editors (Prenatal Massage & Birth Doula Support) */}
          {[
            {
              key: 'prenatal-faq',
              heading: 'Prenatal Massage — FAQ Section',
              subtitle: 'Manage the heading and Q&A items shown on the Prenatal Massage page.',
              idPrefix: 'prenatal-faq',
              defaultQuestion: 'New Prenatal Massage Question',
              data: prenatalFaqData,
              update: updatePrenatalFaq,
              reset: resetPrenatalFaq,
            },
            {
              key: 'doula-faq',
              heading: 'Birth Doula Support — FAQ Section',
              subtitle: 'Manage the heading and Q&A items shown on the Birth Doula Support page.',
              idPrefix: 'doula-faq',
              defaultQuestion: 'New Birth Doula Question',
              data: doulaFaqData,
              update: updateDoulaFaq,
              reset: resetDoulaFaq,
            },
            {
              key: 'infant-faq',
              heading: 'Signature Infant Massage & Bath — FAQ Section',
              subtitle: 'Manage the heading and Q&A items shown on the Signature Infant Massage & Bath page.',
              idPrefix: 'infant-faq',
              defaultQuestion: 'New Infant Massage Question',
              data: infantFaqData,
              update: updateInfantFaq,
              reset: resetInfantFaq,
            },
            {
              key: 'combo-faq',
              heading: 'Mother & Baby Combo — FAQ Section',
              subtitle: 'Manage the heading and Q&A items shown on the Mother & Baby Combo Packages page.',
              idPrefix: 'combo-faq',
              defaultQuestion: 'New Combo Package Question',
              data: comboFaqData,
              update: updateComboFaq,
              reset: resetComboFaq,
            },
            {
              key: 'lactation-faq',
              heading: 'Lactation & Feeding Support — FAQ Section',
              subtitle: 'Manage the heading and Q&A items shown on the Lactation & Feeding Support page.',
              idPrefix: 'lactation-faq',
              defaultQuestion: 'New Lactation & Feeding Question',
              data: lactationFaqData,
              update: updateLactationFaq,
              reset: resetLactationFaq,
            },
            {
              key: 'consultation-faq',
              heading: 'General Consultation — FAQ Section',
              subtitle: 'Add, edit, delete, and reorder FAQ questions shown on the General Consultation page.',
              idPrefix: 'consultation-faq',
              defaultQuestion: 'New General Consultation Question',
              data: consultationFaqData,
              update: updateConsultationFaq,
              reset: resetConsultationFaq,
            },
          ].map((faqGroup) => (
            <div
              key={faqGroup.key}
              className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
                <div>
                  <h3 className="font-heading text-lg font-bold text-stone-900">
                    {faqGroup.heading}
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">{faqGroup.subtitle}</p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      faqGroup.reset();
                      notify(`Reset ${faqGroup.heading} to default`);
                    }}
                    className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      faqGroup.update({
                        faqs: [
                          ...faqGroup.data.faqs,
                          {
                            id: `${faqGroup.idPrefix}-${Date.now()}`,
                            q: faqGroup.defaultQuestion,
                            a: 'Enter the answer for expectant mothers here.',
                          },
                        ],
                      });
                      notify(`Added new item to ${faqGroup.heading}`);
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add FAQ</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                  FAQ Section Heading
                </label>
                <input
                  type="text"
                  value={faqGroup.data.sectionTitle}
                  onChange={(e) => faqGroup.update({ sectionTitle: e.target.value })}
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
                />
              </div>

              <div className="space-y-3">
                {faqGroup.data.faqs.map((faq, fIdx) => (
                  <div
                    key={faq.id}
                    className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-stone-800">
                        Question {fIdx + 1}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={fIdx === 0}
                          onClick={() => {
                            if (fIdx === 0) return;
                            const nextFaqs = [...faqGroup.data.faqs];
                            const [moved] = nextFaqs.splice(fIdx, 1);
                            nextFaqs.splice(fIdx - 1, 0, moved);
                            faqGroup.update({ faqs: nextFaqs });
                            notify('Moved question up');
                          }}
                          title="Move Up"
                          className="p-1 rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 text-stone-600 cursor-pointer"
                        >
                          <ChevronUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={fIdx === faqGroup.data.faqs.length - 1}
                          onClick={() => {
                            if (fIdx >= faqGroup.data.faqs.length - 1) return;
                            const nextFaqs = [...faqGroup.data.faqs];
                            const [moved] = nextFaqs.splice(fIdx, 1);
                            nextFaqs.splice(fIdx + 1, 0, moved);
                            faqGroup.update({ faqs: nextFaqs });
                            notify('Moved question down');
                          }}
                          title="Move Down"
                          className="p-1 rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 text-stone-600 cursor-pointer"
                        >
                          <ChevronDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            faqGroup.update({
                              faqs: faqGroup.data.faqs.filter((item) => item.id !== faq.id),
                            });
                            notify('FAQ removed');
                          }}
                          title="Delete FAQ"
                          className="p-1 text-red-500 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-stone-600 mb-1">
                        Question
                      </label>
                      <input
                        type="text"
                        value={faq.q}
                        onChange={(e) => {
                          const updated = faqGroup.data.faqs.map((item) =>
                            item.id === faq.id ? { ...item, q: e.target.value } : item,
                          );
                          faqGroup.update({ faqs: updated });
                        }}
                        className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded-lg bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-stone-600 mb-1">
                        Answer
                      </label>
                      <textarea
                        rows={3}
                        value={faq.a}
                        onChange={(e) => {
                          const updated = faqGroup.data.faqs.map((item) =>
                            item.id === faq.id ? { ...item, a: e.target.value } : item,
                          );
                          faqGroup.update({ faqs: updated });
                        }}
                        className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded-lg bg-white resize-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Section G: Mother & Baby Combo Packages Editor (Standard & Premium Tabs) */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Mother &amp; Baby Combo — Explore Our Packages (Standard &amp; Premium)
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Manage SSC Standard and SPC Premium package names, pricing, inclusions, and highlights.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetComboPackages();
                    notify('Reset Combo Packages to default');
                  }}
                  className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateComboPackages({
                      packages: [
                        ...comboPackagesData.packages,
                        {
                          id: `combo-custom-${Date.now()}`,
                          name: 'New SSC Package',
                          tier: 'standard',
                          included: ['15 Sessions of Infant Massage & Bath', '10 Sessions of Postpartum Massage & Wrap'],
                          isPopular: false,
                        },
                      ],
                    });
                    notify('Added new Combo Package');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Combo Package</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {comboPackagesData.packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800">{pkg.name}</span>
                    <div className="flex items-center gap-2">
                      <label className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#7B1131] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={Boolean(pkg.isPopular)}
                          onChange={(e) => {
                            updateComboPackages({
                              packages: comboPackagesData.packages.map((item) =>
                                item.id === pkg.id ? { ...item, isPopular: e.target.checked } : item,
                              ),
                            });
                          }}
                        />
                        <span>Most Popular</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          updateComboPackages({
                            packages: comboPackagesData.packages.filter((item) => item.id !== pkg.id),
                          });
                          notify(`Removed ${pkg.name}`);
                        }}
                        className="text-red-500 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600 mb-1">
                        Package Name
                      </label>
                      <input
                        type="text"
                        value={pkg.name}
                        onChange={(e) => {
                          updateComboPackages({
                            packages: comboPackagesData.packages.map((item) =>
                              item.id === pkg.id ? { ...item, name: e.target.value } : item,
                            ),
                          });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600 mb-1">
                        Category Tab
                      </label>
                      <select
                        value={pkg.tier}
                        onChange={(e) => {
                          updateComboPackages({
                            packages: comboPackagesData.packages.map((item) =>
                              item.id === pkg.id
                                ? { ...item, tier: e.target.value as 'standard' | 'premium' }
                                : item,
                            ),
                          });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white"
                      >
                        <option value="standard">Standard</option>
                        <option value="premium">Premium</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600 mb-1">
                        Price (Optional)
                      </label>
                      <input
                        type="text"
                        value={pkg.priceDisplay || ''}
                        onChange={(e) => {
                          updateComboPackages({
                            packages: comboPackagesData.packages.map((item) =>
                              item.id === pkg.id ? { ...item, priceDisplay: e.target.value } : item,
                            ),
                          });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Included Items (one per line)
                    </label>
                    <textarea
                      rows={2}
                      value={pkg.included.join('\n')}
                      onChange={(e) => {
                        updateComboPackages({
                          packages: comboPackagesData.packages.map((item) =>
                            item.id === pkg.id
                              ? { ...item, included: e.target.value.split('\n').filter(Boolean) }
                              : item,
                          ),
                        });
                      }}
                      className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>

                  {pkg.tier === 'premium' && (
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600 mb-1">
                        Postpartum Care Details (one per line)
                      </label>
                      <textarea
                        rows={3}
                        value={(pkg.postpartumDetails || []).join('\n')}
                        onChange={(e) => {
                          updateComboPackages({
                            packages: comboPackagesData.packages.map((item) =>
                              item.id === pkg.id
                                ? {
                                    ...item,
                                    postpartumDetails: e.target.value.split('\n').filter(Boolean),
                                  }
                                : item,
                            ),
                          });
                        }}
                        className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Short Description (Optional)
                    </label>
                    <input
                      type="text"
                      value={pkg.description || ''}
                      onChange={(e) => {
                        updateComboPackages({
                          packages: comboPackagesData.packages.map((item) =>
                            item.id === pkg.id ? { ...item, description: e.target.value } : item,
                          ),
                        });
                      }}
                      className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <AdminNannyCmsEditor
            onNotify={notify}
            onJumpToTestimonials={() => setActivePage('home')}
          />
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. CLASSES PAGE CMS */}
      {/* ========================================================================= */}
      {activePage === 'classes' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Section A: Explore Our Classes */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-3">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Explore Our Classes
                </h3>
              </div>

              <button
                type="button"
                onClick={addExploreClass}
                className="px-3.5 py-2 rounded-xl bg-[#7B1131] hover:bg-[#5E0D25] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs transition-colors shrink-0 self-start sm:self-auto"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Class</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Section Title</label>
                <input
                  type="text"
                  value={classesExploreData.sectionTitle}
                  onChange={(e) => updateClassesExplore({ sectionTitle: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Section Subtitle</label>
                <input
                  type="text"
                  value={classesExploreData.sectionSubtitle}
                  onChange={(e) => updateClassesExplore({ sectionSubtitle: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl"
                />
              </div>
            </div>

            {classesExploreData.classes.length === 0 ? (
              <div className="p-6 rounded-xl border-2 border-dashed border-stone-200 bg-stone-50/50 text-center space-y-2">
                <p className="text-xs text-stone-500">No classes currently configured in Explore Our Classes.</p>
                <button
                  type="button"
                  onClick={addExploreClass}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Class</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {classesExploreData.classes.map((cls, cIdx) => {
                  const isNewlyAdded = recentlyAddedItemId === cls.id;
                  return (
                    <div
                      key={cls.id}
                      data-cms-item-id={cls.id}
                      className={`p-4 rounded-xl border space-y-3 transition-colors ${
                        isNewlyAdded
                          ? 'border-[#7B1131] bg-[#7B1131]/[0.03] ring-2 ring-[#7B1131]/20'
                          : 'border-stone-200 bg-stone-50/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-xs font-bold text-stone-800 truncate">
                            {cls.title || 'Untitled Class'}
                          </span>
                          {isNewlyAdded && (
                            <span className="px-2 py-0.5 rounded-full bg-[#7B1131] text-white text-[9px] font-bold uppercase tracking-wider shrink-0">
                              New
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs font-bold text-[#7B1131]">
                            {cls.currency || 'INR'} {cls.pricing}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeExploreClassItem(cIdx)}
                            aria-label={`Remove ${cls.title || 'class'}`}
                            title="Delete class"
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <MediaInput
                        label="Class Image"
                        value={cls.image}
                        onChange={(val) => updateExploreClassItem(cIdx, { image: val })}
                        onNotify={notify}
                      />

                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Class Title</label>
                          <input
                            type="text"
                            data-cms-title-input="true"
                            value={cls.title}
                            onChange={(e) => updateExploreClassItem(cIdx, { title: e.target.value })}
                            className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Price Label</label>
                          <input
                            type="text"
                            value={cls.priceDisplay || ''}
                            onChange={(e) => updateExploreClassItem(cIdx, { priceDisplay: e.target.value })}
                            placeholder="From $110 Onwards"
                            className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Price</label>
                          <input
                            type="number"
                            value={cls.pricing}
                            onChange={(e) => updateExploreClassItem(cIdx, { pricing: Number(e.target.value) || 0 })}
                            className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Type</label>
                          <CustomSelect
                            value={cls.type || 'class'}
                            fullWidth
                            menuAlign="left"
                            triggerClassName="bg-white border-stone-200 text-stone-800 hover:border-[#7B1131]/50 py-1 px-2 rounded text-xs font-medium"
                            options={[
                              { value: 'class', label: 'Class' },
                              { value: 'package', label: 'Package' },
                            ]}
                            onChange={(val) => updateExploreClassItem(cIdx, { type: val as 'class' | 'package' })}
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Duration</label>
                          <input
                            type="text"
                            value={cls.duration}
                            onChange={(e) => updateExploreClassItem(cIdx, { duration: e.target.value })}
                            placeholder="e.g. 2.5 Hours"
                            className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Mode Label</label>
                          <input
                            type="text"
                            value={cls.modeShort}
                            onChange={(e) =>
                              updateExploreClassItem(cIdx, { modeShort: e.target.value, mode: e.target.value })
                            }
                            placeholder="e.g. Studio & Online"
                            className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-stone-600">Who It Is For</label>
                        <textarea
                          rows={2}
                          value={cls.whoItIsFor}
                          onChange={(e) => updateExploreClassItem(cIdx, { whoItIsFor: e.target.value })}
                          className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-stone-600">
                          Key Highlights (one per line)
                        </label>
                        <textarea
                          rows={3}
                          value={(cls.highlights || []).join('\n')}
                          onChange={(e) =>
                            updateExploreClassItem(cIdx, { highlights: e.target.value.split('\n') })
                          }
                          placeholder="Enter one highlight per line..."
                          className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Section B: Popular Classes Parents Start With */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-3">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Popular Classes Parents Start With
                </h3>
              </div>

              <button
                type="button"
                onClick={addPopularClass}
                className="px-3.5 py-2 rounded-xl bg-[#7B1131] hover:bg-[#5E0D25] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs transition-colors shrink-0 self-start sm:self-auto"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Class</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Section Title</label>
                <input
                  type="text"
                  value={classesPopularData.sectionTitle}
                  onChange={(e) => updateClassesPopular({ sectionTitle: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Section Subtitle</label>
                <input
                  type="text"
                  value={classesPopularData.sectionSubtitle}
                  onChange={(e) => updateClassesPopular({ sectionSubtitle: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl"
                />
              </div>
            </div>

            {classesPopularData.classes.length === 0 ? (
              <div className="p-6 rounded-xl border-2 border-dashed border-stone-200 bg-stone-50/50 text-center space-y-2">
                <p className="text-xs text-stone-500">No classes currently featured in Popular Classes Parents Start With.</p>
                <button
                  type="button"
                  onClick={addPopularClass}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Class</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {classesPopularData.classes.map((cls, cIdx) => {
                  const isNewlyAdded = recentlyAddedItemId === cls.id;
                  return (
                    <div
                      key={cls.id}
                      data-cms-item-id={cls.id}
                      className={`p-4 rounded-xl border space-y-3 transition-colors ${
                        isNewlyAdded
                          ? 'border-[#7B1131] bg-[#7B1131]/[0.03] ring-2 ring-[#7B1131]/20'
                          : 'border-stone-200 bg-stone-50/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-xs font-bold text-stone-800 truncate">
                            {cls.title || 'Untitled Class'}
                          </span>
                          {isNewlyAdded && (
                            <span className="px-2 py-0.5 rounded-full bg-[#7B1131] text-white text-[9px] font-bold uppercase tracking-wider shrink-0">
                              New
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs font-extrabold text-[#7B1131]">₹{cls.pricing}</span>
                          <button
                            type="button"
                            onClick={() => removePopularClassItem(cIdx)}
                            aria-label={`Remove ${cls.title || 'class'}`}
                            title="Delete class"
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <MediaInput
                        label="Class Image"
                        value={cls.image}
                        onChange={(val) => updatePopularClassItem(cIdx, { image: val })}
                        onNotify={notify}
                      />

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Title</label>
                          <input
                            type="text"
                            data-cms-title-input="true"
                            value={cls.title}
                            onChange={(e) => updatePopularClassItem(cIdx, { title: e.target.value })}
                            className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Price (Numeric)</label>
                          <input
                            type="number"
                            value={cls.pricing}
                            onChange={(e) => updatePopularClassItem(cIdx, { pricing: Number(e.target.value) || 0 })}
                            className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Duration</label>
                          <input
                            type="text"
                            value={cls.duration}
                            onChange={(e) => updatePopularClassItem(cIdx, { duration: e.target.value })}
                            placeholder="e.g. 3.0 Hours"
                            className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Mode Label</label>
                          <input
                            type="text"
                            value={cls.modeShort}
                            onChange={(e) =>
                              updatePopularClassItem(cIdx, { modeShort: e.target.value, mode: e.target.value })
                            }
                            placeholder="e.g. Studio & Online"
                            className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Rating Badge</label>
                          <input
                            type="text"
                            value={cls.rating}
                            onChange={(e) => updatePopularClassItem(cIdx, { rating: e.target.value })}
                            placeholder="e.g. 4.98/5 Rating"
                            className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Graduates Badge</label>
                          <input
                            type="text"
                            value={cls.graduatesCount}
                            onChange={(e) => updatePopularClassItem(cIdx, { graduatesCount: e.target.value })}
                            placeholder="e.g. 2,800+ Couples Graduated"
                            className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-stone-600">Tagline</label>
                        <textarea
                          rows={2}
                          value={cls.tagline}
                          onChange={(e) => updatePopularClassItem(cIdx, { tagline: e.target.value })}
                          className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-stone-600">Who It Is For</label>
                        <textarea
                          rows={2}
                          value={cls.whoItIsFor}
                          onChange={(e) => updatePopularClassItem(cIdx, { whoItIsFor: e.target.value })}
                          className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-stone-600">
                          Key Practical Takeaways (one per line)
                        </label>
                        <textarea
                          rows={3}
                          value={(cls.highlights || []).join('\n')}
                          onChange={(e) =>
                            updatePopularClassItem(cIdx, { highlights: e.target.value.split('\n') })
                          }
                          placeholder="Enter one takeaway per line..."
                          className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Section C: Classes Page FAQ Section */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Classes Page — FAQ Section
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Add, edit, delete, and reorder FAQ questions shown on the Classes page.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetClassesFaq();
                    notify('Reset Classes FAQs to default');
                  }}
                  className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateClassesFaq({
                      faqs: [
                        ...classesFaqData.faqs,
                        {
                          id: `cls-faq-${Date.now()}`,
                          q: 'New Class Question',
                          a: 'Enter the answer for expectant parents and learners here.',
                        },
                      ],
                    });
                    notify('Added new Classes FAQ item');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                FAQ Section Heading
              </label>
              <input
                type="text"
                value={classesFaqData.sectionTitle}
                onChange={(e) => updateClassesFaq({ sectionTitle: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
              />
            </div>

            <div className="space-y-3">
              {classesFaqData.faqs.map((faq, fIdx) => (
                <div
                  key={faq.id}
                  className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800">
                      Question {fIdx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={fIdx === 0}
                        onClick={() => {
                          if (fIdx === 0) return;
                          const next = [...classesFaqData.faqs];
                          [next[fIdx - 1], next[fIdx]] = [next[fIdx], next[fIdx - 1]];
                          updateClassesFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={fIdx >= classesFaqData.faqs.length - 1}
                        onClick={() => {
                          if (fIdx >= classesFaqData.faqs.length - 1) return;
                          const next = [...classesFaqData.faqs];
                          [next[fIdx], next[fIdx + 1]] = [next[fIdx + 1], next[fIdx]];
                          updateClassesFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateClassesFaq({
                            faqs: classesFaqData.faqs.filter((_, i) => i !== fIdx),
                          });
                          notify('Deleted FAQ item');
                        }}
                        className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                        title="Delete FAQ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Question
                    </label>
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => {
                        const updated = classesFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, q: e.target.value } : item,
                        );
                        updateClassesFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Answer
                    </label>
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) => {
                        const updated = classesFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, a: e.target.value } : item,
                        );
                        updateClassesFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section D: Traditional Baby Massage & Bath Class FAQ Section */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Traditional Baby Massage &amp; Bath Class — FAQ Section
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Add, edit, delete, and reorder FAQ questions shown on the Traditional Baby Massage &amp; Bath Class page.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetBabyMassageClassFaq();
                    notify('Reset Traditional Baby Massage & Bath Class FAQs to default');
                  }}
                  className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateBabyMassageClassFaq({
                      faqs: [
                        ...babyMassageClassFaqData.faqs,
                        {
                          id: `bm-cls-faq-${Date.now()}`,
                          q: 'New Question',
                          a: 'Enter the answer for parents here.',
                        },
                      ],
                    });
                    notify('Added new Baby Massage Class FAQ item');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                FAQ Section Heading
              </label>
              <input
                type="text"
                value={babyMassageClassFaqData.sectionTitle}
                onChange={(e) => updateBabyMassageClassFaq({ sectionTitle: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
              />
            </div>

            <div className="space-y-3">
              {babyMassageClassFaqData.faqs.map((faq, fIdx) => (
                <div
                  key={faq.id}
                  className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800">
                      Question {fIdx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={fIdx === 0}
                        onClick={() => {
                          if (fIdx === 0) return;
                          const next = [...babyMassageClassFaqData.faqs];
                          [next[fIdx - 1], next[fIdx]] = [next[fIdx], next[fIdx - 1]];
                          updateBabyMassageClassFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={fIdx >= babyMassageClassFaqData.faqs.length - 1}
                        onClick={() => {
                          if (fIdx >= babyMassageClassFaqData.faqs.length - 1) return;
                          const next = [...babyMassageClassFaqData.faqs];
                          [next[fIdx], next[fIdx + 1]] = [next[fIdx + 1], next[fIdx]];
                          updateBabyMassageClassFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateBabyMassageClassFaq({
                            faqs: babyMassageClassFaqData.faqs.filter((_, i) => i !== fIdx),
                          });
                          notify('Deleted FAQ item');
                        }}
                        className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                        title="Delete FAQ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Question
                    </label>
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => {
                        const updated = babyMassageClassFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, q: e.target.value } : item,
                        );
                        updateBabyMassageClassFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Answer
                    </label>
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) => {
                        const updated = babyMassageClassFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, a: e.target.value } : item,
                        );
                        updateBabyMassageClassFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section E: Newborn Care Class FAQ Section */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Newborn Care Class — FAQ Section
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Add, edit, delete, and reorder FAQ questions shown on the Newborn Care Class page.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetNewbornCareClassFaq();
                    notify('Reset Newborn Care Class FAQs to default');
                  }}
                  className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateNewbornCareClassFaq({
                      faqs: [
                        ...newbornCareClassFaqData.faqs,
                        {
                          id: `nc-cls-faq-${Date.now()}`,
                          q: 'New Question',
                          a: 'Enter the answer for parents here.',
                        },
                      ],
                    });
                    notify('Added new Newborn Care Class FAQ item');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                FAQ Section Heading
              </label>
              <input
                type="text"
                value={newbornCareClassFaqData.sectionTitle}
                onChange={(e) => updateNewbornCareClassFaq({ sectionTitle: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
              />
            </div>

            <div className="space-y-3">
              {newbornCareClassFaqData.faqs.map((faq, fIdx) => (
                <div
                  key={faq.id}
                  className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800">
                      Question {fIdx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={fIdx === 0}
                        onClick={() => {
                          if (fIdx === 0) return;
                          const next = [...newbornCareClassFaqData.faqs];
                          [next[fIdx - 1], next[fIdx]] = [next[fIdx], next[fIdx - 1]];
                          updateNewbornCareClassFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={fIdx >= newbornCareClassFaqData.faqs.length - 1}
                        onClick={() => {
                          if (fIdx >= newbornCareClassFaqData.faqs.length - 1) return;
                          const next = [...newbornCareClassFaqData.faqs];
                          [next[fIdx], next[fIdx + 1]] = [next[fIdx + 1], next[fIdx]];
                          updateNewbornCareClassFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateNewbornCareClassFaq({
                            faqs: newbornCareClassFaqData.faqs.filter((_, i) => i !== fIdx),
                          });
                          notify('Deleted FAQ item');
                        }}
                        className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                        title="Delete FAQ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Question
                    </label>
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => {
                        const updated = newbornCareClassFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, q: e.target.value } : item,
                        );
                        updateNewbornCareClassFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Answer
                    </label>
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) => {
                        const updated = newbornCareClassFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, a: e.target.value } : item,
                        );
                        updateNewbornCareClassFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section F: Postpartum & Confinement Preparation Class FAQ Section */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Postpartum &amp; Confinement Preparation Class — FAQ Section
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Add, edit, delete, and reorder FAQ questions shown on the Postpartum &amp; Confinement Preparation Class page.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetPostpartumClassFaq();
                    notify('Reset Postpartum & Confinement Class FAQs to default');
                  }}
                  className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updatePostpartumClassFaq({
                      faqs: [
                        ...postpartumClassFaqData.faqs,
                        {
                          id: `pp-cls-faq-${Date.now()}`,
                          q: 'New Question',
                          a: 'Enter the answer for parents here.',
                        },
                      ],
                    });
                    notify('Added new Postpartum Class FAQ item');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                FAQ Section Heading
              </label>
              <input
                type="text"
                value={postpartumClassFaqData.sectionTitle}
                onChange={(e) => updatePostpartumClassFaq({ sectionTitle: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
              />
            </div>

            <div className="space-y-3">
              {postpartumClassFaqData.faqs.map((faq, fIdx) => (
                <div
                  key={faq.id}
                  className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800">
                      Question {fIdx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={fIdx === 0}
                        onClick={() => {
                          if (fIdx === 0) return;
                          const next = [...postpartumClassFaqData.faqs];
                          [next[fIdx - 1], next[fIdx]] = [next[fIdx], next[fIdx - 1]];
                          updatePostpartumClassFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={fIdx >= postpartumClassFaqData.faqs.length - 1}
                        onClick={() => {
                          if (fIdx >= postpartumClassFaqData.faqs.length - 1) return;
                          const next = [...postpartumClassFaqData.faqs];
                          [next[fIdx], next[fIdx + 1]] = [next[fIdx + 1], next[fIdx]];
                          updatePostpartumClassFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updatePostpartumClassFaq({
                            faqs: postpartumClassFaqData.faqs.filter((_, i) => i !== fIdx),
                          });
                          notify('Deleted FAQ item');
                        }}
                        className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                        title="Delete FAQ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Question
                    </label>
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => {
                        const updated = postpartumClassFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, q: e.target.value } : item,
                        );
                        updatePostpartumClassFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Answer
                    </label>
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) => {
                        const updated = postpartumClassFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, a: e.target.value } : item,
                        );
                        updatePostpartumClassFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section G: Birth Preparation Class FAQ Section */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Birth Preparation Class — FAQ Section
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Add, edit, delete, and reorder FAQ questions shown on the Birth Preparation Class page.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetBirthPrepClassFaq();
                    notify('Reset Birth Preparation Class FAQs to default');
                  }}
                  className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateBirthPrepClassFaq({
                      faqs: [
                        ...birthPrepClassFaqData.faqs,
                        {
                          id: `bp-cls-faq-${Date.now()}`,
                          q: 'New Question',
                          a: 'Enter the answer for parents here.',
                        },
                      ],
                    });
                    notify('Added new Birth Preparation Class FAQ item');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                FAQ Section Heading
              </label>
              <input
                type="text"
                value={birthPrepClassFaqData.sectionTitle}
                onChange={(e) => updateBirthPrepClassFaq({ sectionTitle: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
              />
            </div>

            <div className="space-y-3">
              {birthPrepClassFaqData.faqs.map((faq, fIdx) => (
                <div
                  key={faq.id}
                  className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800">
                      Question {fIdx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={fIdx === 0}
                        onClick={() => {
                          if (fIdx === 0) return;
                          const next = [...birthPrepClassFaqData.faqs];
                          [next[fIdx - 1], next[fIdx]] = [next[fIdx], next[fIdx - 1]];
                          updateBirthPrepClassFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={fIdx >= birthPrepClassFaqData.faqs.length - 1}
                        onClick={() => {
                          if (fIdx >= birthPrepClassFaqData.faqs.length - 1) return;
                          const next = [...birthPrepClassFaqData.faqs];
                          [next[fIdx], next[fIdx + 1]] = [next[fIdx + 1], next[fIdx]];
                          updateBirthPrepClassFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateBirthPrepClassFaq({
                            faqs: birthPrepClassFaqData.faqs.filter((_, i) => i !== fIdx),
                          });
                          notify('Deleted FAQ item');
                        }}
                        className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                        title="Delete FAQ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Question
                    </label>
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => {
                        const updated = birthPrepClassFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, q: e.target.value } : item,
                        );
                        updateBirthPrepClassFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Answer
                    </label>
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) => {
                        const updated = birthPrepClassFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, a: e.target.value } : item,
                        );
                        updateBirthPrepClassFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section H: Breastfeeding & Bottle Feeding Class FAQ Section */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Breastfeeding &amp; Bottle Feeding Class — FAQ Section
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Add, edit, delete, and reorder FAQ questions shown on the Breastfeeding &amp; Bottle Feeding Class page.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetBreastfeedingClassFaq();
                    notify('Reset Breastfeeding & Bottle Feeding Class FAQs to default');
                  }}
                  className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateBreastfeedingClassFaq({
                      faqs: [
                        ...breastfeedingClassFaqData.faqs,
                        {
                          id: `bf-cls-faq-${Date.now()}`,
                          q: 'New Question',
                          a: 'Enter the answer for parents here.',
                        },
                      ],
                    });
                    notify('Added new Breastfeeding Class FAQ item');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                FAQ Section Heading
              </label>
              <input
                type="text"
                value={breastfeedingClassFaqData.sectionTitle}
                onChange={(e) => updateBreastfeedingClassFaq({ sectionTitle: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
              />
            </div>

            <div className="space-y-3">
              {breastfeedingClassFaqData.faqs.map((faq, fIdx) => (
                <div
                  key={faq.id}
                  className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800">
                      Question {fIdx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={fIdx === 0}
                        onClick={() => {
                          if (fIdx === 0) return;
                          const next = [...breastfeedingClassFaqData.faqs];
                          [next[fIdx - 1], next[fIdx]] = [next[fIdx], next[fIdx - 1]];
                          updateBreastfeedingClassFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={fIdx >= breastfeedingClassFaqData.faqs.length - 1}
                        onClick={() => {
                          if (fIdx >= breastfeedingClassFaqData.faqs.length - 1) return;
                          const next = [...breastfeedingClassFaqData.faqs];
                          [next[fIdx], next[fIdx + 1]] = [next[fIdx + 1], next[fIdx]];
                          updateBreastfeedingClassFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateBreastfeedingClassFaq({
                            faqs: breastfeedingClassFaqData.faqs.filter((_, i) => i !== fIdx),
                          });
                          notify('Deleted FAQ item');
                        }}
                        className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                        title="Delete FAQ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Question
                    </label>
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => {
                        const updated = breastfeedingClassFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, q: e.target.value } : item,
                        );
                        updateBreastfeedingClassFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Answer
                    </label>
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) => {
                        const updated = breastfeedingClassFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, a: e.target.value } : item,
                        );
                        updateBreastfeedingClassFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section I: Prenatal Movement & Comfort Class FAQ Section */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Prenatal Movement &amp; Comfort Class — FAQ Section
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Add, edit, delete, and reorder FAQ questions shown on the Prenatal Movement &amp; Comfort Class page.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetPrenatalMovementClassFaq();
                    notify('Reset Prenatal Movement & Comfort Class FAQs to default');
                  }}
                  className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updatePrenatalMovementClassFaq({
                      faqs: [
                        ...prenatalMovementClassFaqData.faqs,
                        {
                          id: `pm-cls-faq-${Date.now()}`,
                          q: 'New Question',
                          a: 'Enter the answer for parents here.',
                        },
                      ],
                    });
                    notify('Added new Prenatal Movement Class FAQ item');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                FAQ Section Heading
              </label>
              <input
                type="text"
                value={prenatalMovementClassFaqData.sectionTitle}
                onChange={(e) => updatePrenatalMovementClassFaq({ sectionTitle: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
              />
            </div>

            <div className="space-y-3">
              {prenatalMovementClassFaqData.faqs.map((faq, fIdx) => (
                <div
                  key={faq.id}
                  className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800">
                      Question {fIdx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={fIdx === 0}
                        onClick={() => {
                          if (fIdx === 0) return;
                          const next = [...prenatalMovementClassFaqData.faqs];
                          [next[fIdx - 1], next[fIdx]] = [next[fIdx], next[fIdx - 1]];
                          updatePrenatalMovementClassFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={fIdx >= prenatalMovementClassFaqData.faqs.length - 1}
                        onClick={() => {
                          if (fIdx >= prenatalMovementClassFaqData.faqs.length - 1) return;
                          const next = [...prenatalMovementClassFaqData.faqs];
                          [next[fIdx], next[fIdx + 1]] = [next[fIdx + 1], next[fIdx]];
                          updatePrenatalMovementClassFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updatePrenatalMovementClassFaq({
                            faqs: prenatalMovementClassFaqData.faqs.filter((_, i) => i !== fIdx),
                          });
                          notify('Deleted FAQ item');
                        }}
                        className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                        title="Delete FAQ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Question
                    </label>
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => {
                        const updated = prenatalMovementClassFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, q: e.target.value } : item,
                        );
                        updatePrenatalMovementClassFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Answer
                    </label>
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) => {
                        const updated = prenatalMovementClassFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, a: e.target.value } : item,
                        );
                        updatePrenatalMovementClassFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section J: Pregnancy & Postpartum Nutrition Class FAQ Section */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Pregnancy &amp; Postpartum Nutrition Class — FAQ Section
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Add, edit, delete, and reorder FAQ questions shown on the Pregnancy &amp; Postpartum Nutrition Class page.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetNutritionClassFaq();
                    notify('Reset Pregnancy & Postpartum Nutrition Class FAQs to default');
                  }}
                  className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateNutritionClassFaq({
                      faqs: [
                        ...nutritionClassFaqData.faqs,
                        {
                          id: `nut-cls-faq-${Date.now()}`,
                          q: 'New Question',
                          a: 'Enter the answer for parents here.',
                        },
                      ],
                    });
                    notify('Added new Nutrition Class FAQ item');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                FAQ Section Heading
              </label>
              <input
                type="text"
                value={nutritionClassFaqData.sectionTitle}
                onChange={(e) => updateNutritionClassFaq({ sectionTitle: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
              />
            </div>

            <div className="space-y-3">
              {nutritionClassFaqData.faqs.map((faq, fIdx) => (
                <div
                  key={faq.id}
                  className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800">
                      Question {fIdx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={fIdx === 0}
                        onClick={() => {
                          if (fIdx === 0) return;
                          const next = [...nutritionClassFaqData.faqs];
                          [next[fIdx - 1], next[fIdx]] = [next[fIdx], next[fIdx - 1]];
                          updateNutritionClassFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={fIdx >= nutritionClassFaqData.faqs.length - 1}
                        onClick={() => {
                          if (fIdx >= nutritionClassFaqData.faqs.length - 1) return;
                          const next = [...nutritionClassFaqData.faqs];
                          [next[fIdx], next[fIdx + 1]] = [next[fIdx + 1], next[fIdx]];
                          updateNutritionClassFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateNutritionClassFaq({
                            faqs: nutritionClassFaqData.faqs.filter((_, i) => i !== fIdx),
                          });
                          notify('Deleted FAQ item');
                        }}
                        className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                        title="Delete FAQ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Question
                    </label>
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => {
                        const updated = nutritionClassFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, q: e.target.value } : item,
                        );
                        updateNutritionClassFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Answer
                    </label>
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) => {
                        const updated = nutritionClassFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, a: e.target.value } : item,
                        );
                        updateNutritionClassFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section K: Family & Helper Newborn Care Class FAQ Section */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Family &amp; Helper Newborn Care Class — FAQ Section
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Add, edit, delete, and reorder FAQ questions shown on the Family &amp; Helper Newborn Care Class page.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetFamilyHelperClassFaq();
                    notify('Reset Family & Helper Newborn Care Class FAQs to default');
                  }}
                  className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateFamilyHelperClassFaq({
                      faqs: [
                        ...familyHelperClassFaqData.faqs,
                        {
                          id: `fh-cls-faq-${Date.now()}`,
                          q: 'New Question',
                          a: 'Enter the answer for parents here.',
                        },
                      ],
                    });
                    notify('Added new Family & Helper Class FAQ item');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                FAQ Section Heading
              </label>
              <input
                type="text"
                value={familyHelperClassFaqData.sectionTitle}
                onChange={(e) => updateFamilyHelperClassFaq({ sectionTitle: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
              />
            </div>

            <div className="space-y-3">
              {familyHelperClassFaqData.faqs.map((faq, fIdx) => (
                <div
                  key={faq.id}
                  className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800">
                      Question {fIdx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={fIdx === 0}
                        onClick={() => {
                          if (fIdx === 0) return;
                          const next = [...familyHelperClassFaqData.faqs];
                          [next[fIdx - 1], next[fIdx]] = [next[fIdx], next[fIdx - 1]];
                          updateFamilyHelperClassFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={fIdx >= familyHelperClassFaqData.faqs.length - 1}
                        onClick={() => {
                          if (fIdx >= familyHelperClassFaqData.faqs.length - 1) return;
                          const next = [...familyHelperClassFaqData.faqs];
                          [next[fIdx], next[fIdx + 1]] = [next[fIdx + 1], next[fIdx]];
                          updateFamilyHelperClassFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateFamilyHelperClassFaq({
                            faqs: familyHelperClassFaqData.faqs.filter((_, i) => i !== fIdx),
                          });
                          notify('Deleted FAQ item');
                        }}
                        className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                        title="Delete FAQ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Question
                    </label>
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => {
                        const updated = familyHelperClassFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, q: e.target.value } : item,
                        );
                        updateFamilyHelperClassFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Answer
                    </label>
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) => {
                        const updated = familyHelperClassFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, a: e.target.value } : item,
                        );
                        updateFamilyHelperClassFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section L: Newborn Care, Massage, Bath & Feeding Class Package FAQ Section */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Newborn Care, Massage, Bath &amp; Feeding Class Package — FAQ Section
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Add, edit, delete, and reorder FAQ questions shown on the Newborn Care, Massage, Bath &amp; Feeding Class Package page.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetNewbornPackageFaq();
                    notify('Reset Newborn Care, Massage, Bath & Feeding Package FAQs to default');
                  }}
                  className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateNewbornPackageFaq({
                      faqs: [
                        ...newbornPackageFaqData.faqs,
                        {
                          id: `nb-pkg-faq-${Date.now()}`,
                          q: 'New Question',
                          a: 'Enter the answer for parents here.',
                        },
                      ],
                    });
                    notify('Added new Newborn Package FAQ item');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                FAQ Section Heading
              </label>
              <input
                type="text"
                value={newbornPackageFaqData.sectionTitle}
                onChange={(e) => updateNewbornPackageFaq({ sectionTitle: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
              />
            </div>

            <div className="space-y-3">
              {newbornPackageFaqData.faqs.map((faq, fIdx) => (
                <div
                  key={faq.id}
                  className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800">
                      Question {fIdx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={fIdx === 0}
                        onClick={() => {
                          if (fIdx === 0) return;
                          const next = [...newbornPackageFaqData.faqs];
                          [next[fIdx - 1], next[fIdx]] = [next[fIdx], next[fIdx - 1]];
                          updateNewbornPackageFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={fIdx >= newbornPackageFaqData.faqs.length - 1}
                        onClick={() => {
                          if (fIdx >= newbornPackageFaqData.faqs.length - 1) return;
                          const next = [...newbornPackageFaqData.faqs];
                          [next[fIdx], next[fIdx + 1]] = [next[fIdx + 1], next[fIdx]];
                          updateNewbornPackageFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateNewbornPackageFaq({
                            faqs: newbornPackageFaqData.faqs.filter((_, i) => i !== fIdx),
                          });
                          notify('Deleted FAQ item');
                        }}
                        className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                        title="Delete FAQ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Question
                    </label>
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => {
                        const updated = newbornPackageFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, q: e.target.value } : item,
                        );
                        updateNewbornPackageFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Answer
                    </label>
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) => {
                        const updated = newbornPackageFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, a: e.target.value } : item,
                        );
                        updateNewbornPackageFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section M: Birth, Newborn Care & Postpartum Preparation Package FAQ Section */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Birth, Newborn Care &amp; Postpartum Preparation Package — FAQ Section
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Add, edit, delete, and reorder FAQ questions shown on the Birth, Newborn Care &amp; Postpartum Preparation Package page.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetBirthPostpartumPackageFaq();
                    notify('Reset Birth, Newborn Care & Postpartum Package FAQs to default');
                  }}
                  className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateBirthPostpartumPackageFaq({
                      faqs: [
                        ...birthPostpartumPackageFaqData.faqs,
                        {
                          id: `bpp-pkg-faq-${Date.now()}`,
                          q: 'New Question',
                          a: 'Enter the answer for parents here.',
                        },
                      ],
                    });
                    notify('Added new Birth & Postpartum Package FAQ item');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                FAQ Section Heading
              </label>
              <input
                type="text"
                value={birthPostpartumPackageFaqData.sectionTitle}
                onChange={(e) =>
                  updateBirthPostpartumPackageFaq({ sectionTitle: e.target.value })
                }
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
              />
            </div>

            <div className="space-y-3">
              {birthPostpartumPackageFaqData.faqs.map((faq, fIdx) => (
                <div
                  key={faq.id}
                  className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800">
                      Question {fIdx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={fIdx === 0}
                        onClick={() => {
                          if (fIdx === 0) return;
                          const next = [...birthPostpartumPackageFaqData.faqs];
                          [next[fIdx - 1], next[fIdx]] = [next[fIdx], next[fIdx - 1]];
                          updateBirthPostpartumPackageFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={fIdx >= birthPostpartumPackageFaqData.faqs.length - 1}
                        onClick={() => {
                          if (fIdx >= birthPostpartumPackageFaqData.faqs.length - 1) return;
                          const next = [...birthPostpartumPackageFaqData.faqs];
                          [next[fIdx], next[fIdx + 1]] = [next[fIdx + 1], next[fIdx]];
                          updateBirthPostpartumPackageFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateBirthPostpartumPackageFaq({
                            faqs: birthPostpartumPackageFaqData.faqs.filter((_, i) => i !== fIdx),
                          });
                          notify('Deleted FAQ item');
                        }}
                        className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                        title="Delete FAQ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Question
                    </label>
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => {
                        const updated = birthPostpartumPackageFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, q: e.target.value } : item,
                        );
                        updateBirthPostpartumPackageFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Answer
                    </label>
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) => {
                        const updated = birthPostpartumPackageFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, a: e.target.value } : item,
                        );
                        updateBirthPostpartumPackageFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section N: Premium Birth, Newborn Care & Postpartum Nutrition Package FAQ Section */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Premium Birth, Newborn Care &amp; Postpartum Nutrition Package — FAQ Section
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Add, edit, delete, and reorder FAQ questions shown on the Premium Birth, Newborn Care &amp; Postpartum Nutrition Package page.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetPremiumPackageFaq();
                    notify('Reset Premium Package FAQs to default');
                  }}
                  className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updatePremiumPackageFaq({
                      faqs: [
                        ...premiumPackageFaqData.faqs,
                        {
                          id: `prem-pkg-faq-${Date.now()}`,
                          q: 'New Question',
                          a: 'Enter the answer for parents here.',
                        },
                      ],
                    });
                    notify('Added new Premium Package FAQ item');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                FAQ Section Heading
              </label>
              <input
                type="text"
                value={premiumPackageFaqData.sectionTitle}
                onChange={(e) => updatePremiumPackageFaq({ sectionTitle: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
              />
            </div>

            <div className="space-y-3">
              {premiumPackageFaqData.faqs.map((faq, fIdx) => (
                <div
                  key={faq.id}
                  className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800">
                      Question {fIdx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={fIdx === 0}
                        onClick={() => {
                          if (fIdx === 0) return;
                          const next = [...premiumPackageFaqData.faqs];
                          [next[fIdx - 1], next[fIdx]] = [next[fIdx], next[fIdx - 1]];
                          updatePremiumPackageFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Up
                      </button>
                      <button
                        type="button"
                        disabled={fIdx >= premiumPackageFaqData.faqs.length - 1}
                        onClick={() => {
                          if (fIdx >= premiumPackageFaqData.faqs.length - 1) return;
                          const next = [...premiumPackageFaqData.faqs];
                          [next[fIdx], next[fIdx + 1]] = [next[fIdx + 1], next[fIdx]];
                          updatePremiumPackageFaq({ faqs: next });
                        }}
                        className="px-2 py-1 text-[10px] font-bold rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 cursor-pointer"
                      >
                        Down
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updatePremiumPackageFaq({
                            faqs: premiumPackageFaqData.faqs.filter((_, i) => i !== fIdx),
                          });
                          notify('Deleted FAQ item');
                        }}
                        className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded cursor-pointer"
                        title="Delete FAQ"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Question
                    </label>
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => {
                        const updated = premiumPackageFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, q: e.target.value } : item,
                        );
                        updatePremiumPackageFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Answer
                    </label>
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) => {
                        const updated = premiumPackageFaqData.faqs.map((item, i) =>
                          i === fIdx ? { ...item, a: e.target.value } : item,
                        );
                        updatePremiumPackageFaq({ faqs: updated });
                      }}
                      className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. PRODUCTS PAGE CMS */}
      {/* ========================================================================= */}
      {activePage === 'products' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Section A: Shop SEY by SEYOL (Banner & Catalog Products) */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-3">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Shop SEY by SEYOL
                </h3>
              </div>

              <button
                type="button"
                onClick={handleAddCatalogProduct}
                className="px-3.5 py-2 rounded-xl bg-[#7B1131] hover:bg-[#5E0D25] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs transition-colors shrink-0 self-start sm:self-auto"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Product</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Catalog Banner Title</label>
                <input
                  type="text"
                  value={productsCatalogData.heroTitle}
                  onChange={(e) => updateProductsCatalog({ heroTitle: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Catalog Banner Subtitle</label>
                <input
                  type="text"
                  value={productsCatalogData.heroSubtitle}
                  onChange={(e) => updateProductsCatalog({ heroSubtitle: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Catalog Section Heading</label>
                <input
                  type="text"
                  value={productsCatalogData.catalogTitle}
                  onChange={(e) => updateProductsCatalog({ catalogTitle: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl"
                />
              </div>
            </div>

            <MediaInput
              label="Promotional Banner Image"
              value={productsCatalogData.heroImage}
              onChange={(val) => updateProductsCatalog({ heroImage: val })}
              onNotify={notify}
            />

            <div className="pt-4 border-t border-stone-100 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-800">
                  Catalog Products ({products.length})
                </span>
              </div>

              {products.length === 0 ? (
              <div className="p-6 rounded-xl border-2 border-dashed border-stone-200 bg-stone-50/50 text-center space-y-2">
                <p className="text-xs text-stone-500">No products currently listed under Shop SEY by SEYOL.</p>
                <button
                  type="button"
                  onClick={handleAddCatalogProduct}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Product</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                {products.map((prod) => {
                  const isNewlyAdded = recentlyAddedItemId === prod.id;
                  return (
                    <div
                      key={prod.id}
                      data-cms-item-id={prod.id}
                      className={`p-4 rounded-xl border space-y-3 transition-colors ${
                        isNewlyAdded
                          ? 'border-[#7B1131] bg-[#7B1131]/[0.03] ring-2 ring-[#7B1131]/20'
                          : 'border-stone-200 bg-stone-50/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-xs font-bold text-stone-800 truncate">
                            {prod.title || 'Untitled Product'}
                          </span>
                          {isNewlyAdded && (
                            <span className="px-2 py-0.5 rounded-full bg-[#7B1131] text-white text-[9px] font-bold uppercase tracking-wider shrink-0">
                              New
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs font-extrabold text-[#7B1131]">
                            ₹{(Number(prod.price) || 0).toLocaleString()}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveCatalogProduct(prod)}
                            aria-label={`Remove ${prod.title || 'product'}`}
                            title="Delete product"
                            className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <MediaInput
                        label="Product Image"
                        value={prod.image}
                        onChange={(val) => handleUpdateCatalogProduct(prod, { image: val })}
                        onNotify={notify}
                      />

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Product Title</label>
                          <input
                            type="text"
                            data-cms-title-input="true"
                            value={prod.title}
                            onChange={(e) => handleUpdateCatalogProduct(prod, { title: e.target.value })}
                            className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Price (INR ₹)</label>
                          <input
                            type="number"
                            value={prod.price}
                            onChange={(e) =>
                              handleUpdateCatalogProduct(prod, { price: Number(e.target.value) || 0 })
                            }
                            className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Category</label>
                          <CustomSelect
                            value={prod.category}
                            fullWidth
                            menuAlign="left"
                            triggerClassName="bg-white border-stone-200 text-stone-800 hover:border-[#7B1131]/50 py-1 px-2 rounded text-xs font-medium"
                            options={[
                              { value: 'baby-massage', label: 'Baby Massage Oil' },
                              { value: 'mother-postpartum', label: 'Mother Postpartum' },
                              { value: 'digestive-relief', label: 'Digestive & Colic' },
                              { value: 'bath-wellness', label: 'Bath & Herbs' },
                              { value: 'curated-bundle', label: 'Curated Bundle' },
                            ]}
                            onChange={(val) =>
                              handleUpdateCatalogProduct(prod, { category: val as Product['category'] })
                            }
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Volume / Size</label>
                          <input
                            type="text"
                            value={prod.volume}
                            onChange={(e) => handleUpdateCatalogProduct(prod, { volume: e.target.value })}
                            placeholder="e.g. 200 ml"
                            className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Badge</label>
                          <input
                            type="text"
                            value={prod.badge || ''}
                            onChange={(e) => handleUpdateCatalogProduct(prod, { badge: e.target.value })}
                            placeholder="e.g. Bestseller"
                            className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-stone-600">Short Description</label>
                        <textarea
                          rows={2}
                          value={prod.shortDescription}
                          onChange={(e) =>
                            handleUpdateCatalogProduct(prod, {
                              shortDescription: e.target.value,
                              fullDescription: prod.id.startsWith('product-custom-')
                                ? e.target.value
                                : prod.fullDescription,
                            })
                          }
                          className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-stone-600">
                          Feature Tags (comma-separated)
                        </label>
                        <input
                          type="text"
                          value={(prod.tags || []).join(',')}
                          onChange={(e) =>
                            handleUpdateCatalogProduct(prod, {
                              tags: e.target.value.split(','),
                            })
                          }
                          placeholder="e.g. 100% Pure, Edible-Grade"
                          className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            </div>
          </div>

          {/* Section B: Shop by Routine */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-4">
            <div className="pb-4 border-b border-stone-100">
              <h3 className="font-heading text-lg font-bold text-stone-900">
                Shop by Routine
              </h3>
            </div>
            <p className="text-xs text-stone-600">
              (You can manage all Shop by Routine items, pricing, images, and routine categories directly from the <strong>Start Here</strong> tab above, which automatically mirrors here.)
            </p>
          </div>

          {/* Section C: SEYOL Favourites */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  SEYOL Favourites
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  const newFav = {
                    id: `fav-${Date.now()}`,
                    title: 'New SEYOL Favourite Item',
                    badge: 'Bestseller',
                    volume: '200 ml',
                    price: 650,
                    displayPrice: '₹650',
                    rating: 5,
                    reviewCount: 42,
                    shortBenefit: 'Sacred Ayurvedic & postpartum essential tested by families.',
                    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=800',
                    link: '/products',
                  };
                  updateProductsFavourites({
                    products: [...productsFavouritesData.products, newFav],
                  });
                  notify('Added new SEYOL Favourite product');
                }}
                className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Favourite Product</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {productsFavouritesData.products.map((fav, fIdx) => (
                <div key={fav.id} className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800">{fav.title}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const newFavs = productsFavouritesData.products.filter((_, idx) => idx !== fIdx);
                        updateProductsFavourites({ products: newFavs });
                        notify('Product removed');
                      }}
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <MediaInput
                    label="Product Image"
                    value={fav.image}
                    onChange={(val) => {
                      const newFavs = [...productsFavouritesData.products];
                      newFavs[fIdx].image = val;
                      updateProductsFavourites({ products: newFavs });
                    }}
                    onNotify={notify}
                  />

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Product Title</label>
                      <input
                        type="text"
                        value={fav.title}
                        onChange={(e) => {
                          const newFavs = [...productsFavouritesData.products];
                          newFavs[fIdx].title = e.target.value;
                          updateProductsFavourites({ products: newFavs });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Display Price</label>
                      <input
                        type="text"
                        value={fav.displayPrice}
                        onChange={(e) => {
                          const newFavs = [...productsFavouritesData.products];
                          newFavs[fIdx].displayPrice = e.target.value;
                          updateProductsFavourites({ products: newFavs });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Badge</label>
                      <input
                        type="text"
                        value={fav.badge || ''}
                        onChange={(e) => {
                          const newFavs = [...productsFavouritesData.products];
                          newFavs[fIdx].badge = e.target.value;
                          updateProductsFavourites({ products: newFavs });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600">Short Benefit / Description</label>
                    <textarea
                      rows={2}
                      value={fav.shortBenefit}
                      onChange={(e) => {
                        const newFavs = [...productsFavouritesData.products];
                        newFavs[fIdx].shortBenefit = e.target.value;
                        updateProductsFavourites({ products: newFavs });
                      }}
                      className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. CAREER AND TRAINING PAGE CMS */}
      {/* ========================================================================= */}
      {activePage === 'careers' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Section A: Learn with SEYOL, Grow with SEYOL */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="pb-4 border-b border-stone-100">
              <h3 className="font-heading text-lg font-bold text-stone-900">
                Learn with SEYOL, Grow with SEYOL
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Career Hero Title</label>
                <input
                  type="text"
                  value={careersLearnGrowData.heroTitle}
                  onChange={(e) => updateCareersLearnGrow({ heroTitle: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Career Hero Subtitle</label>
                <input
                  type="text"
                  value={careersLearnGrowData.heroSubtitle}
                  onChange={(e) => updateCareersLearnGrow({ heroSubtitle: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Primary Button Text</label>
                <input
                  type="text"
                  value={careersLearnGrowData.primaryCtaText}
                  onChange={(e) => updateCareersLearnGrow({ primaryCtaText: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Secondary Button Text</label>
                <input
                  type="text"
                  value={careersLearnGrowData.secondaryCtaText}
                  onChange={(e) => updateCareersLearnGrow({ secondaryCtaText: e.target.value })}
                  className="w-full px-3 py-2 text-xs border border-stone-200 rounded-xl"
                />
              </div>
            </div>

            {/* Career Pillars */}
            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-bold text-stone-800 uppercase tracking-wider">
                Career Training Pillars (Cards)
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {careersLearnGrowData.pillars.map((plr, pIdx) => (
                  <div key={plr.id} className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3">
                    <span className="text-xs font-bold text-stone-800">{plr.title}</span>

                    <MediaInput
                      label="Pillar Image"
                      value={plr.image}
                      onChange={(val) => {
                        const newPillars = [...careersLearnGrowData.pillars];
                        newPillars[pIdx].image = val;
                        updateCareersLearnGrow({ pillars: newPillars });
                      }}
                      onNotify={notify}
                    />

                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Title</label>
                      <input
                        type="text"
                        value={plr.title}
                        onChange={(e) => {
                          const newPillars = [...careersLearnGrowData.pillars];
                          newPillars[pIdx].title = e.target.value;
                          updateCareersLearnGrow({ pillars: newPillars });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Description</label>
                      <textarea
                        rows={2}
                        value={plr.description}
                        onChange={(e) => {
                          const newPillars = [...careersLearnGrowData.pillars];
                          newPillars[pIdx].description = e.target.value;
                          updateCareersLearnGrow({ pillars: newPillars });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Career FAQ Editor (Add, Edit, Delete, Reorder) */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Career &amp; Join SEYOL — FAQ Section
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Add, edit, delete, and reorder FAQ questions shown on the Careers page.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetCareerFaq();
                    notify('Reset Career FAQs to default');
                  }}
                  className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateCareerFaq({
                      faqs: [
                        ...careerFaqData.faqs,
                        {
                          id: `career-faq-${Date.now()}`,
                          q: 'New Caregiver Question',
                          a: 'Enter answer details here...',
                        },
                      ],
                    });
                    notify('Added new FAQ to Career page');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                FAQ Section Heading
              </label>
              <input
                type="text"
                value={careerFaqData.sectionTitle}
                onChange={(e) => updateCareerFaq({ sectionTitle: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
              />
            </div>

            <div className="space-y-3">
              {careerFaqData.faqs.map((faq, fIdx) => (
                <div
                  key={faq.id}
                  className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800">
                      Question {fIdx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={fIdx === 0}
                        onClick={() => {
                          if (fIdx === 0) return;
                          const next = [...careerFaqData.faqs];
                          const [moved] = next.splice(fIdx, 1);
                          next.splice(fIdx - 1, 0, moved);
                          updateCareerFaq({ faqs: next });
                          notify('Moved question up');
                        }}
                        title="Move Up"
                        className="p-1 rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 text-stone-600 cursor-pointer"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={fIdx === careerFaqData.faqs.length - 1}
                        onClick={() => {
                          if (fIdx >= careerFaqData.faqs.length - 1) return;
                          const next = [...careerFaqData.faqs];
                          const [moved] = next.splice(fIdx, 1);
                          next.splice(fIdx + 1, 0, moved);
                          updateCareerFaq({ faqs: next });
                          notify('Moved question down');
                        }}
                        title="Move Down"
                        className="p-1 rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 text-stone-600 cursor-pointer"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateCareerFaq({
                            faqs: careerFaqData.faqs.filter((item) => item.id !== faq.id),
                          });
                          notify('Removed Career FAQ');
                        }}
                        title="Delete FAQ"
                        className="p-1 text-red-500 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <input
                    type="text"
                    value={faq.q}
                    onChange={(e) =>
                      updateCareerFaq({
                        faqs: careerFaqData.faqs.map((item) =>
                          item.id === faq.id ? { ...item, q: e.target.value } : item,
                        ),
                      })
                    }
                    className="w-full px-3 py-1.5 text-xs font-bold border border-stone-200 rounded-lg bg-white"
                  />
                  <textarea
                    rows={2}
                    value={faq.a}
                    onChange={(e) =>
                      updateCareerFaq({
                        faqs: careerFaqData.faqs.map((item) =>
                          item.id === faq.id ? { ...item, a: e.target.value } : item,
                        ),
                      })
                    }
                    className="w-full px-3 py-1.5 text-xs border border-stone-200 rounded-lg bg-white resize-none"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. RESOURCES PAGE CMS */}
      {/* ========================================================================= */}
      {activePage === 'resources' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Section A: Choose by Stage */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="pb-4 border-b border-stone-100">
              <h3 className="font-heading text-lg font-bold text-stone-900">
                Choose by Stage
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {resourcesChooseStageData.stages.map((stg, idx) => (
                <div key={stg.id} className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3">
                  <span className="text-xs font-bold text-stone-800">{stg.title}</span>

                  <MediaInput
                    label="Resource Stage Image"
                    value={stg.image}
                    onChange={(val) => {
                      const newStages = [...resourcesChooseStageData.stages];
                      newStages[idx].image = val;
                      updateResourcesChooseStage({ stages: newStages });
                    }}
                    onNotify={notify}
                  />

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600">Title</label>
                    <input
                      type="text"
                      value={stg.title}
                      onChange={(e) => {
                        const newStages = [...resourcesChooseStageData.stages];
                        newStages[idx].title = e.target.value;
                        updateResourcesChooseStage({ stages: newStages });
                      }}
                      className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600">Subtitle</label>
                    <input
                      type="text"
                      value={stg.subtitle}
                      onChange={(e) => {
                        const newStages = [...resourcesChooseStageData.stages];
                        newStages[idx].subtitle = e.target.value;
                        updateResourcesChooseStage({ stages: newStages });
                      }}
                      className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section B: Most Popular Resources */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="pb-4 border-b border-stone-100">
              <h3 className="font-heading text-lg font-bold text-stone-900">
                Most Popular Resources
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {resourcesMostPopularData.resources.map((res, rIdx) => (
                <div key={res.id} className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800">{res.title}</span>
                    <span className="text-xs font-bold text-[#7B1131]">{res.price}</span>
                  </div>

                  <MediaInput
                    label="Resource Image"
                    value={res.image}
                    onChange={(val) => {
                      const newResources = [...resourcesMostPopularData.resources];
                      newResources[rIdx].image = val;
                      updateResourcesMostPopular({ resources: newResources });
                    }}
                    onNotify={notify}
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Title</label>
                      <input
                        type="text"
                        value={res.title}
                        onChange={(e) => {
                          const newResources = [...resourcesMostPopularData.resources];
                          newResources[rIdx].title = e.target.value;
                          updateResourcesMostPopular({ resources: newResources });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Price</label>
                      <input
                        type="text"
                        value={res.price}
                        onChange={(e) => {
                          const newResources = [...resourcesMostPopularData.resources];
                          newResources[rIdx].price = e.target.value;
                          updateResourcesMostPopular({ resources: newResources });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600">Description</label>
                    <textarea
                      rows={2}
                      value={res.description}
                      onChange={(e) => {
                        const newResources = [...resourcesMostPopularData.resources];
                        newResources[rIdx].description = e.target.value;
                        updateResourcesMostPopular({ resources: newResources });
                      }}
                      className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section C: SEYOL's Digital Resources */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="pb-4 border-b border-stone-100">
              <h3 className="font-heading text-lg font-bold text-stone-900">
                SEYOL Digital Resources
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {resourcesDigitalData.resources.map((res, rIdx) => (
                <div key={res.id} className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800">{res.title}</span>
                    <span className="text-xs font-bold text-[#7B1131]">{res.priceFormatted}</span>
                  </div>

                  <MediaInput
                    label="Cover Image"
                    value={res.image}
                    onChange={(val) => {
                      const newResources = [...resourcesDigitalData.resources];
                      newResources[rIdx].image = val;
                      updateResourcesDigital({ resources: newResources });
                    }}
                    onNotify={notify}
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Title</label>
                      <input
                        type="text"
                        value={res.title}
                        onChange={(e) => {
                          const newResources = [...resourcesDigitalData.resources];
                          newResources[rIdx].title = e.target.value;
                          updateResourcesDigital({ resources: newResources });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Price Display</label>
                      <input
                        type="text"
                        value={res.priceFormatted}
                        onChange={(e) => {
                          const newResources = [...resourcesDigitalData.resources];
                          newResources[rIdx].priceFormatted = e.target.value;
                          updateResourcesDigital({ resources: newResources });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section D: Resource Bundles */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="pb-4 border-b border-stone-100">
              <h3 className="font-heading text-lg font-bold text-stone-900">
                Resource Bundles
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {resourcesBundlesData.bundles.map((bdl, bIdx) => (
                <div key={bdl.id} className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800">{bdl.title}</span>
                    <span className="text-xs font-bold text-[#7B1131]">{bdl.price}</span>
                  </div>

                  <MediaInput
                    label="Bundle Image"
                    value={bdl.image}
                    onChange={(val) => {
                      const newBundles = [...resourcesBundlesData.bundles];
                      newBundles[bIdx].image = val;
                      updateResourcesBundles({ bundles: newBundles });
                    }}
                    onNotify={notify}
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Bundle Title</label>
                      <input
                        type="text"
                        value={bdl.title}
                        onChange={(e) => {
                          const newBundles = [...resourcesBundlesData.bundles];
                          newBundles[bIdx].title = e.target.value;
                          updateResourcesBundles({ bundles: newBundles });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Price</label>
                      <input
                        type="text"
                        value={bdl.price}
                        onChange={(e) => {
                          const newBundles = [...resourcesBundlesData.bundles];
                          newBundles[bIdx].price = e.target.value;
                          updateResourcesBundles({ bundles: newBundles });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600">Description</label>
                    <textarea
                      rows={2}
                      value={bdl.description}
                      onChange={(e) => {
                        const newBundles = [...resourcesBundlesData.bundles];
                        newBundles[bIdx].description = e.target.value;
                        updateResourcesBundles({ bundles: newBundles });
                      }}
                      className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section E: Access the SEYOL Video Library */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Access the SEYOL Video Library
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  const newVid = {
                    id: `vid-${Date.now()}`,
                    title: 'New Member Video Guide',
                    duration: '03:30',
                    category: 'Newborn Care & Mother Healing',
                    instructor: 'SEYOL Certified Doula',
                    thumbnail: '/images/seyol-video-thumb-1.jpg',
                    youtubeIdOrUrl: 'b81N3XU_c6M',
                    description: 'Step-by-step masterclass demonstrating safe handling and calming routines.',
                    keyTakeaways: ['Safe physical technique', 'Practical comfort measures'],
                  };
                  updateResourcesVideoLibrary({
                    videos: [...resourcesVideoLibraryData.videos, newVid],
                  });
                  notify('Added new member video to library');
                }}
                className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Member Video</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {resourcesVideoLibraryData.videos.map((vid, vIdx) => (
                <div key={vid.id} className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800">{vid.title}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const newVids = resourcesVideoLibraryData.videos.filter((_, idx) => idx !== vIdx);
                        updateResourcesVideoLibrary({ videos: newVids });
                        notify('Video removed');
                      }}
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Video Title</label>
                      <input
                        type="text"
                        value={vid.title}
                        onChange={(e) => {
                          const newVids = [...resourcesVideoLibraryData.videos];
                          newVids[vIdx].title = e.target.value;
                          updateResourcesVideoLibrary({ videos: newVids });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Duration</label>
                      <input
                        type="text"
                        value={vid.duration}
                        onChange={(e) => {
                          const newVids = [...resourcesVideoLibraryData.videos];
                          newVids[vIdx].duration = e.target.value;
                          updateResourcesVideoLibrary({ videos: newVids });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                  </div>

                  {/* Video & Thumbnail Controls */}
                  <div className="space-y-3 pt-1">
                    <MediaInput
                      label="Video Upload or YouTube URL"
                      type="video"
                      value={vid.youtubeIdOrUrl}
                      onChange={(val) => {
                        const newVids = [...resourcesVideoLibraryData.videos];
                        newVids[vIdx].youtubeIdOrUrl = val;
                        updateResourcesVideoLibrary({ videos: newVids });
                      }}
                      onNotify={notify}
                    />
                    <MediaInput
                      label="Separate Video Thumbnail"
                      type="image"
                      value={vid.thumbnail}
                      onChange={(val) => {
                        const newVids = [...resourcesVideoLibraryData.videos];
                        newVids[vIdx].thumbnail = val;
                        updateResourcesVideoLibrary({ videos: newVids });
                      }}
                      onNotify={notify}
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600">Description</label>
                    <textarea
                      rows={2}
                      value={vid.description}
                      onChange={(e) => {
                        const newVids = [...resourcesVideoLibraryData.videos];
                        newVids[vIdx].description = e.target.value;
                        updateResourcesVideoLibrary({ videos: newVids });
                      }}
                      className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section F: Free by SEYOL (Bite-Sized Learning) */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Free by SEYOL (Bite-Sized Learning)
                </h3>
              </div>

              <button
                type="button"
                onClick={() => {
                  const newSocial = {
                    id: Date.now(),
                    platform: 'Instagram',
                    platformTag: 'INSTAGRAM REELS',
                    title: 'New Quick Care Tip',
                    description: 'Everyday gentle handling and feeding cues demonstration.',
                    thumbnail: '/images/seyol-instagram-1.jpg',
                    duration: '00:45',
                    url: 'https://www.instagram.com/',
                  };
                  updateResourcesFreeLearning({
                    videos: [...resourcesFreeLearningData.videos, newSocial],
                  });
                  notify('Added new bite-sized learning video');
                }}
                className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Social Video</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {resourcesFreeLearningData.videos.map((vid, idx) => (
                <div key={vid.id} className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-800">{vid.title}</span>
                    <button
                      type="button"
                      onClick={() => {
                        const newSocials = resourcesFreeLearningData.videos.filter((_, i) => i !== idx);
                        updateResourcesFreeLearning({ videos: newSocials });
                        notify('Video removed');
                      }}
                      className="text-red-500 hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600 mb-1">Platform</label>
                      <CustomSelect
                        fullWidth
                        menuAlign="left"
                        value={vid.platform}
                        onChange={(val) => {
                          const newSocials = [...resourcesFreeLearningData.videos];
                          newSocials[idx].platform = val;
                          newSocials[idx].platformTag = val.toUpperCase();
                          updateResourcesFreeLearning({ videos: newSocials });
                        }}
                        options={[
                          { value: 'Instagram', label: 'Instagram' },
                          { value: 'TikTok', label: 'TikTok' },
                          { value: 'YouTube Shorts', label: 'YouTube Shorts' },
                          { value: 'Facebook', label: 'Facebook' },
                        ]}
                        triggerClassName="px-2.5 py-1.5 rounded-lg bg-white border-stone-200 text-stone-800 hover:border-[#7B1131]/50"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Duration</label>
                      <input
                        type="text"
                        value={vid.duration}
                        onChange={(e) => {
                          const newSocials = [...resourcesFreeLearningData.videos];
                          newSocials[idx].duration = e.target.value;
                          updateResourcesFreeLearning({ videos: newSocials });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Video Link</label>
                      <input
                        type="text"
                        value={vid.url}
                        onChange={(e) => {
                          const newSocials = [...resourcesFreeLearningData.videos];
                          newSocials[idx].url = e.target.value;
                          updateResourcesFreeLearning({ videos: newSocials });
                        }}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      >
                      </input>
                    </div>
                  </div>

                  <MediaInput
                    label="Video Thumbnail Image"
                    value={vid.thumbnail}
                    onChange={(val) => {
                      const newSocials = [...resourcesFreeLearningData.videos];
                      newSocials[idx].thumbnail = val;
                      updateResourcesFreeLearning({ videos: newSocials });
                    }}
                    onNotify={notify}
                  />

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600">Video Title</label>
                    <input
                      type="text"
                      value={vid.title}
                      onChange={(e) => {
                        const newSocials = [...resourcesFreeLearningData.videos];
                        newSocials[idx].title = e.target.value;
                        updateResourcesFreeLearning({ videos: newSocials });
                      }}
                      className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600">Description</label>
                    <textarea
                      rows={2}
                      value={vid.description}
                      onChange={(e) => {
                        const newSocials = [...resourcesFreeLearningData.videos];
                        newSocials[idx].description = e.target.value;
                        updateResourcesFreeLearning({ videos: newSocials });
                      }}
                      className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section G: Questions Before You Purchase or Sign Up? (Resources FAQ Editor) */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-2">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Resources Page — FAQ Section
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  Add, edit, delete, and reorder FAQ questions shown on the Resources page.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    resetResourcesFaq();
                    notify('Reset Resources FAQs to default');
                  }}
                  className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    updateResourcesFaq({
                      faqs: [
                        ...resourcesFaqData.faqs,
                        {
                          id: `res-faq-${Date.now()}`,
                          q: 'New Resource Question',
                          a: 'Enter the answer for parents here.',
                        },
                      ],
                    });
                    notify('Added new Resources FAQ item');
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add FAQ</span>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700 mb-1">
                FAQ Section Heading
              </label>
              <input
                type="text"
                value={resourcesFaqData.sectionTitle}
                onChange={(e) => updateResourcesFaq({ sectionTitle: e.target.value })}
                className="w-full px-3.5 py-2 text-xs rounded-xl bg-stone-50 border border-stone-200 focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#7B1131]"
              />
            </div>

            <div className="space-y-3">
              {resourcesFaqData.faqs.map((faq, fIdx) => (
                <div
                  key={faq.id}
                  className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800">
                      Question {fIdx + 1}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={fIdx === 0}
                        onClick={() => {
                          if (fIdx === 0) return;
                          const nextFaqs = [...resourcesFaqData.faqs];
                          const [moved] = nextFaqs.splice(fIdx, 1);
                          nextFaqs.splice(fIdx - 1, 0, moved);
                          updateResourcesFaq({ faqs: nextFaqs });
                          notify('Moved question up');
                        }}
                        title="Move Up"
                        className="p-1 rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 text-stone-600 cursor-pointer"
                      >
                        <ChevronUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={fIdx === resourcesFaqData.faqs.length - 1}
                        onClick={() => {
                          if (fIdx >= resourcesFaqData.faqs.length - 1) return;
                          const nextFaqs = [...resourcesFaqData.faqs];
                          const [moved] = nextFaqs.splice(fIdx, 1);
                          nextFaqs.splice(fIdx + 1, 0, moved);
                          updateResourcesFaq({ faqs: nextFaqs });
                          notify('Moved question down');
                        }}
                        title="Move Down"
                        className="p-1 rounded border border-stone-200 bg-white hover:bg-stone-100 disabled:opacity-40 text-stone-600 cursor-pointer"
                      >
                        <ChevronDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          updateResourcesFaq({
                            faqs: resourcesFaqData.faqs.filter((item) => item.id !== faq.id),
                          });
                          notify('FAQ removed');
                        }}
                        title="Delete FAQ"
                        className="p-1 text-red-500 hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Question
                    </label>
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => {
                        const updated = resourcesFaqData.faqs.map((item) =>
                          item.id === faq.id ? { ...item, q: e.target.value } : item,
                        );
                        updateResourcesFaq({ faqs: updated });
                      }}
                      className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600 mb-1">
                      Answer
                    </label>
                    <textarea
                      rows={2}
                      value={faq.a}
                      onChange={(e) => {
                        const updated = resourcesFaqData.faqs.map((item) =>
                          item.id === faq.id ? { ...item, a: e.target.value } : item,
                        );
                        updateResourcesFaq({ faqs: updated });
                      }}
                      className="w-full px-2.5 py-1.5 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================================== */}
      {/* TAB 7: OUR STORY (/our-story)                                            */}
      {/* ======================================================================== */}
      {activePage === 'her-story' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Section A: Meet Ms Jemma Francis */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-3">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Meet Ms Jemma Francis
                </h3>
              </div>

              <div className="flex items-center space-x-2 shrink-0">
                <a
                  href="/our-story#meet-jemma"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold inline-flex items-center space-x-1.5 border border-stone-200 transition-colors"
                >
                  <span>View Live Page</span>
                  <ExternalLink className="w-3.5 h-3.5 text-stone-500" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    updateHerStoryFounder({ items: [...herStoryFounderData.items] });
                    notify('Saved Meet Ms Jemma Francis changes to live website (/our-story)');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#7B1131] hover:bg-[#5E0D25] text-white text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer shadow-xs transition-colors"
                >
                  <Check className="w-3.5 h-3.5 text-[#C89D4B]" />
                  <span>Save Changes</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {herStoryFounderData.items.map((item, idx) => (
                <div
                  key={item.id}
                  data-cms-item-id={item.id}
                  className="p-4 rounded-xl border border-stone-200 bg-stone-50/60 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-stone-800 truncate">
                      {item.title || 'Untitled Profile'}
                    </span>
                  </div>

                  <MediaInput
                    label="Portrait Image"
                    value={item.media}
                    onChange={(val) => updateFounderCard(idx, { media: val })}
                    onNotify={notify}
                  />

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Title / Heading</label>
                      <input
                        type="text"
                        data-cms-title-input="true"
                        value={item.title}
                        onChange={(e) => updateFounderCard(idx, { title: e.target.value })}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Subtitle / Role</label>
                      <input
                        type="text"
                        value={item.subtitle}
                        onChange={(e) => updateFounderCard(idx, { subtitle: e.target.value })}
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-stone-600">Story Content</label>
                    <textarea
                      rows={4}
                      value={item.description}
                      onChange={(e) => updateFounderCard(idx, { description: e.target.value })}
                      className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Featured Quote (Optional)</label>
                      <textarea
                        rows={2}
                        value={item.quote || ''}
                        onChange={(e) => updateFounderCard(idx, { quote: e.target.value })}
                        placeholder="Optional quote shown below story..."
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-stone-600">Quote Author (Optional)</label>
                      <input
                        type="text"
                        value={item.author || ''}
                        onChange={(e) => updateFounderCard(idx, { author: e.target.value })}
                        placeholder="e.g. Ms Jemma Francis"
                        className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section B: Families We Have Walked With */}
          <div className="bg-white p-5 sm:p-6 rounded-2xl border border-stone-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-stone-100 gap-3">
              <div>
                <h3 className="font-heading text-lg font-bold text-stone-900">
                  Families We Have Walked With
                </h3>
              </div>

              <button
                type="button"
                onClick={addFamilyStory}
                className="px-3.5 py-2 rounded-xl bg-[#7B1131] hover:bg-[#5E0D25] text-white text-xs font-bold flex items-center space-x-1.5 cursor-pointer shadow-xs transition-colors shrink-0 self-start sm:self-auto"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Family Story</span>
              </button>
            </div>

            {herStoryFamiliesData.stories.length === 0 ? (
              <div className="p-6 rounded-xl border-2 border-dashed border-stone-200 bg-stone-50/50 text-center space-y-2">
                <p className="text-xs text-stone-500">No family stories or reviews currently added.</p>
                <button
                  type="button"
                  onClick={addFamilyStory}
                  className="px-3.5 py-2 rounded-xl bg-[#7B1131] text-white text-xs font-bold inline-flex items-center space-x-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Family Story</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {herStoryFamiliesData.stories.map((story, idx) => {
                  const isNewlyAdded = recentlyAddedItemId === story.id;
                  return (
                    <div
                      key={story.id}
                      data-cms-item-id={story.id}
                      className={`p-4 rounded-xl border space-y-3 transition-colors ${
                        isNewlyAdded
                          ? 'border-[#7B1131] bg-[#7B1131]/[0.03] ring-2 ring-[#7B1131]/20'
                          : 'border-stone-200 bg-stone-50/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-xs font-bold text-stone-800 truncate">
                            {story.tag || story.author || `Family Story #${idx + 1}`}
                          </span>
                          {isNewlyAdded && (
                            <span className="px-2 py-0.5 rounded-full bg-[#7B1131] text-white text-[9px] font-bold uppercase tracking-wider shrink-0">
                              New
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFamilyStory(idx)}
                          aria-label={`Remove ${story.tag || 'family story'}`}
                          title="Delete family story"
                          className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1 rounded transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <MediaInput
                        label="Family Image"
                        value={story.image}
                        onChange={(val) => updateFamilyStory(idx, { image: val })}
                        onNotify={notify}
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div className="sm:col-span-2">
                          <label className="block text-[10px] font-bold text-stone-600">Care Theme / Tag</label>
                          <input
                            type="text"
                            data-cms-title-input="true"
                            value={story.tag}
                            onChange={(e) => updateFamilyStory(idx, { tag: e.target.value })}
                            placeholder="e.g. Sacred Postpartum Confinement"
                            className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-stone-600">Star Rating</label>
                          <CustomSelect
                            value={String(story.rating || 5)}
                            onChange={(val) => updateFamilyStory(idx, { rating: Number(val) })}
                            options={[
                              { value: '5', label: '5 Stars' },
                              { value: '4', label: '4 Stars' },
                              { value: '3', label: '3 Stars' },
                              { value: '2', label: '2 Stars' },
                              { value: '1', label: '1 Star' },
                            ]}
                            fullWidth
                            menuAlign="right"
                            triggerClassName="px-2 py-1 text-xs rounded bg-white"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-stone-600">Family Name / Attribution (Optional)</label>
                        <input
                          type="text"
                          value={story.author || ''}
                          onChange={(e) => updateFamilyStory(idx, { author: e.target.value })}
                          placeholder="e.g. Priya & Karthik, Chennai"
                          className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-stone-600">Family Review / Testimonial</label>
                        <textarea
                          rows={3}
                          value={story.quote}
                          onChange={(e) => updateFamilyStory(idx, { quote: e.target.value })}
                          className="w-full px-2 py-1 text-xs border border-stone-200 rounded bg-white resize-none"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Confirmation Modal for Resetting to Defaults */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl border border-stone-200 space-y-4">
            <div className="flex items-center space-x-3 text-amber-600">
              <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <h3 className="font-heading text-base font-bold text-stone-900">
                Reset CMS Content to Default?
              </h3>
            </div>
            <p className="text-xs text-stone-600 leading-relaxed">
              This will restore all 7 website sections (Start Here, Services, Classes, Products, Careers, Resources, and Our Story) to the factory default titles, prices, descriptions, and media.
            </p>
            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  resetAllCmsToDefault();
                  setShowResetConfirm(false);
                  notify('Reset all website CMS sections to initial default content');
                }}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow-xs"
              >
                Yes, Reset Everything
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
