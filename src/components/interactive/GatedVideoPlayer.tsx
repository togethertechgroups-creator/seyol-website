'use client';

import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Lock, 
  Unlock, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  ArrowRight,
  ShieldCheck,
  User,
  Mail,
  KeyRound,
  LogOut,
  X,
  AlertCircle,
  Eye,
  EyeOff,
  ChevronDown,
  Volume2,
  Settings,
  Share2
} from 'lucide-react';
import { gatedVideosData } from '../../data/resources';
import { useVideoAuth } from '../../context/VideoAuthContext';
import { useCmsContent } from '../../context/CmsDynamicContext';

export const GatedVideoPlayer: React.FC = () => {
  const { 
    isUnlocked, 
    userName, 
    userEmail, 
    login, 
    signup, 
    logout,
    getVideoAccess 
  } = useVideoAuth();
  const { resourcesVideoLibraryData } = useCmsContent();

  const videos = (resourcesVideoLibraryData?.videos && resourcesVideoLibraryData.videos.length > 0)
    ? resourcesVideoLibraryData.videos
    : (gatedVideosData as any[]);

  const [activeVideoId, setActiveVideoId] = useState<string>(() => videos[0]?.id || 'vid-01');
  const [pendingVideoId, setPendingVideoId] = useState<string | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'signup' | 'login'>('signup');

  // Form states
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [stageInput, setStageInput] = useState('Expecting Mother');
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Verified playback url from backend
  const [verifiedEmbedUrl, setVerifiedEmbedUrl] = useState<string | null>(null);
  const [isCopied, setIsCopied] = useState(false);

  const handleShare = () => {
    if (typeof window !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2200);
    }
  };

  const activeVideoIndex = videos.findIndex((v: any) => v.id === activeVideoId);
  const activeVideo = videos[activeVideoIndex >= 0 ? activeVideoIndex : 0] || videos[0];
  const videoSource = activeVideo?.youtubeIdOrUrl || (activeVideo as any)?.youtubeId || 'b81N3XU_c6M';
  const isDirectVideo = videoSource.startsWith('data:video') || videoSource.endsWith('.mp4') || videoSource.endsWith('.webm') || videoSource.endsWith('.ogg');

  // Request backend authentication verification whenever activeVideoId changes or unlock status updates
  useEffect(() => {
    if (isUnlocked) {
      if (isDirectVideo) {
        setVerifiedEmbedUrl(videoSource);
      } else {
        const ytMatch = videoSource.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
        const cleanYt = ytMatch ? ytMatch[1] : videoSource;
        getVideoAccess(activeVideoId)
          .then((res) => {
            if (res.success && res.youtubeId) {
              setVerifiedEmbedUrl(`https://www.youtube-nocookie.com/embed/${res.youtubeId}?autoplay=1&rel=0`);
            } else {
              setVerifiedEmbedUrl(`https://www.youtube-nocookie.com/embed/${cleanYt}?autoplay=1&rel=0`);
            }
          })
          .catch(() => {
            setVerifiedEmbedUrl(`https://www.youtube-nocookie.com/embed/${cleanYt}?autoplay=1&rel=0`);
          });
      }
    } else {
      setVerifiedEmbedUrl(null);
    }
  }, [isUnlocked, activeVideoId, videoSource, isDirectVideo, getVideoAccess]);

  const handleSelectVideo = (videoId: string) => {
    if (!isUnlocked) {
      setPendingVideoId(videoId);
      setFormError(null);
      setShowAuthModal(true);
      return;
    }
    setActiveVideoId(videoId);
  };

  const handleOpenModal = (mode: 'signup' | 'login', targetVideoId?: string) => {
    if (targetVideoId) {
      setPendingVideoId(targetVideoId);
    }
    setAuthMode(mode);
    setFormError(null);
    setShowAuthModal(true);
  };

  const handleSubmitAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setIsSubmitting(true);

    try {
      if (authMode === 'signup') {
        if (!nameInput.trim()) {
          setFormError('Please enter your full name.');
          setIsSubmitting(false);
          return;
        }
        if (!emailInput.trim()) {
          setFormError('Please enter your email address.');
          setIsSubmitting(false);
          return;
        }
        if (passwordInput.length < 6) {
          setFormError('Password must be at least 6 characters.');
          setIsSubmitting(false);
          return;
        }

        const res = await signup(nameInput.trim(), emailInput.trim(), passwordInput, stageInput);
        if (!res.success) {
          setFormError(res.error || 'Sign up failed. Please try again.');
          setIsSubmitting(false);
          return;
        }
      } else {
        if (!emailInput.trim() || !passwordInput) {
          setFormError('Please enter both email and password.');
          setIsSubmitting(false);
          return;
        }

        const res = await login(emailInput.trim(), passwordInput);
        if (!res.success) {
          setFormError(res.error || 'Invalid email or password.');
          setIsSubmitting(false);
          return;
        }
      }

      if (pendingVideoId) {
        setActiveVideoId(pendingVideoId);
        setPendingVideoId(null);
      }
      setShowAuthModal(false);
      setPasswordInput('');
    } catch (err: any) {
      setFormError(err.message || 'Authentication error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFillDemo = () => {
    setEmailInput('parent@seyol.com');
    setPasswordInput('password123');
    setAuthMode('login');
    setFormError(null);
  };

  return (
    <section 
      id="video-library"
      className="w-full py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EE] text-[#3A1D1D] border-b border-[#EAE1D5]"
    >
      <div className="max-w-7xl mx-auto space-y-10 sm:space-y-12 font-sans">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3.5">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
            {resourcesVideoLibraryData?.sectionTitle ? (
              resourcesVideoLibraryData.sectionTitle
            ) : (
              <>
                Access the SEYOL{' '}
                <span
                  className="italic font-serif text-[#7B1131]"
                  style={{ fontFamily: "'Times New Roman', Times, serif" }}
                >
                  Video Library
                </span>
              </>
            )}
          </h2>

          <p className="font-sans text-xs sm:text-sm md:text-base text-[#6E5652] max-w-2xl mx-auto leading-relaxed">
            {resourcesVideoLibraryData?.sectionSubtitle || 'Filmed in HD with SEYOL educators and real families demonstrating real-time techniques, setup hacks, and care routines.'}
          </p>

          {/* Unlock / Auth Status Pill */}
          <div className="pt-2 flex justify-center">
            {isUnlocked ? (
              <div className="inline-flex items-center space-x-3 bg-[#FAF0EB] border border-[#EAC8D2] px-4 py-2 rounded-full text-xs text-[#7B1131] font-semibold">
                <Unlock className="w-3.5 h-3.5 text-[#C8A45D]" />
                <span>Unlocked for {userName || userEmail || 'Valued Parent'}</span>
                <span className="text-[#EAC8D2]">•</span>
                <button
                  type="button"
                  onClick={logout}
                  className="text-[11px] text-[#7B1131] hover:underline flex items-center space-x-1 cursor-pointer font-bold"
                >
                  <LogOut className="w-3 h-3" />
                  <span>Log out</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => handleOpenModal('signup')}
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-[#7B1131] hover:bg-[#5A0C24] text-white text-xs font-bold transition-all shadow-xs cursor-pointer hover:scale-[1.02]"
              >
                <Lock className="w-3.5 h-3.5 text-[#C8A45D]" />
                <span>Unlock Full Video Library</span>
              </button>
            )}
          </div>
        </div>

        {/* Main Video Section Layout (Player + Playlist Sidebar) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-8 items-start">
          
          {/* LEFT: Video Player + Details (8 cols) */}
          <div className="lg:col-span-8 space-y-5">
            {/* 16:9 Screen Container */}
            <div className="relative aspect-video rounded-3xl overflow-hidden bg-[#240810] shadow-[0_8px_30px_rgba(58,29,29,0.12)] border border-[#EAE1D5] group">
              {isUnlocked && verifiedEmbedUrl ? (
                isDirectVideo ? (
                  <video
                    src={verifiedEmbedUrl}
                    controls
                    autoPlay
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <iframe
                    src={verifiedEmbedUrl}
                    title={activeVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                )
              ) : (
                /* GATED ACCESS SCREEN (styled cleanly like Image 2 + 1) */
                <div 
                  className="relative w-full h-full cursor-pointer select-none"
                  onClick={() => handleOpenModal('login', activeVideo.id)}
                >
                  {/* Blurred Background Thumbnail */}
                  <img
                    src={activeVideo.thumbnail}
                    alt={activeVideo.title}
                    className="w-full h-full object-cover filter blur-[3px] brightness-[0.38] transition-transform duration-500 group-hover:scale-103"
                  />

                  {/* Top Bar inside player (like Image 1) */}
                  <div className="absolute top-0 inset-x-0 p-4 sm:p-5 flex items-center justify-between text-white/80 z-20 bg-gradient-to-b from-black/80 to-transparent">
                    <span className="text-xs sm:text-sm font-semibold truncate max-w-[70%] drop-shadow-sm">
                      {activeVideo.title}
                    </span>
                    <div className="flex items-center space-x-3 text-white/70">
                      <Volume2 className="w-4 h-4 hidden sm:block" />
                      <Settings className="w-4 h-4 hidden sm:block" />
                      <span className="text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-md bg-black/60 border border-white/20">
                        {activeVideo.duration}
                      </span>
                    </div>
                  </div>

                  {/* Center Locked Box (exact gated content from Image 2) */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white space-y-3.5 z-10 bg-black/35">
                    {/* Circle Lock Icon */}
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#7B1131] text-[#C8A45D] flex items-center justify-center border-2 border-[#C8A45D]/70 shadow-2xl transform transition-transform group-hover:scale-110">
                      <Lock className="w-6 h-6 sm:w-7 sm:h-7" />
                    </div>

                    <div className="space-y-1.5 max-w-xl">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#7B1131]/90 text-[10px] sm:text-[11px] font-bold text-[#F5DEB3] tracking-widest uppercase border border-[#C8A45D]/40">
                        LOGIN REQUIRED TO WATCH VIDEOS
                      </span>
                      <h4 className="font-heading text-base sm:text-xl md:text-2xl font-extrabold text-white pt-1 leading-snug drop-shadow-md">
                        {activeVideo.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#F2E2DD] max-w-md mx-auto leading-relaxed font-light">
                        Please Log In or Sign Up to Access the SEYOL Video Library and watch full guided routines.
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenModal('login', activeVideo.id);
                        }}
                        className="px-6 py-2.5 rounded-full bg-[#C8A45D] hover:bg-[#d6b572] text-[#3A1D1D] font-heading font-extrabold text-xs shadow-md flex items-center space-x-2 transition-all cursor-pointer hover:scale-[1.02]"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Log In to Watch</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenModal('signup', activeVideo.id);
                        }}
                        className="px-5 py-2.5 rounded-full bg-white/20 hover:bg-white/30 text-white font-heading font-bold text-xs transition-all border border-white/40 flex items-center space-x-1.5 cursor-pointer backdrop-blur-xs hover:scale-[1.02]"
                      >
                        <span>New Parent? Sign Up</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Bottom Bar inside player */}
                  <div className="absolute bottom-0 inset-x-0 px-4 py-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-center justify-between text-[11px] text-[#F2E2DD] z-20">
                    <span className="uppercase tracking-widest text-[9px] sm:text-[10px] font-bold text-[#C8A45D]">
                      CONDUCTED BY SEYOL CARE SPECIALIST : CERTIFIED BIRTH &amp; POSTPARTUM DOULA
                    </span>
                    <span className="font-semibold text-[10px] text-white/80">
                      0:00 / {activeVideo.duration}
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Active Video Details Box (Simple format matching reference image) */}
            <div className="bg-[#FAF4ED] p-5 sm:p-6 rounded-2xl border border-[#E8DEC8] space-y-3 font-sans text-[#3A1D1D]">
              {/* Title */}
              <h3 className="font-heading text-base sm:text-lg md:text-xl font-extrabold text-[#2C1810] leading-snug">
                {activeVideo.title}
              </h3>

              {/* Meta row + Share button with divider line */}
              <div className="flex items-center justify-between text-xs text-[#7B6A65] pb-3 border-b border-[#D8CDC0]">
                <div className="flex items-center space-x-2">
                  <span>1,420 views</span>
                  <span>•</span>
                  <span>{activeVideo.category}</span>
                  <span>•</span>
                  <span>{activeVideo.duration}</span>
                </div>

                <button
                  type="button"
                  onClick={handleShare}
                  className="flex items-center space-x-1.5 font-bold uppercase tracking-wider text-[11px] sm:text-xs text-[#5C4541] hover:text-[#7B1131] transition-colors cursor-pointer"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>{isCopied ? 'COPIED!' : 'SHARE'}</span>
                </button>
              </div>

              {/* Simple narrative description */}
              <div className="text-xs sm:text-[13.5px] text-[#422C28] leading-[1.75] font-normal space-y-2.5">
                <p>
                  {activeVideo.description}
                </p>
                <p className="text-xs text-[#6E5652] pt-1 border-t border-[#E8DEC8]/60">
                  Conducted by <span className="font-semibold text-[#3A1D1D]">{activeVideo.instructor}</span>. SEYOL educational resources are developed in collaboration with certified birth doulas, lactation consultants, and traditional maternal care practitioners. For personalized support, explore our complete guidance packages.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: Playlist Sidebar (Following Image 1 format with Image 2 content) */}
          <div className="lg:col-span-4 bg-white rounded-3xl border border-[#EAE1D5] p-5 sm:p-6 shadow-xs space-y-4">
            
            {/* Playlist Header (like Image 1) */}
            <div className="flex items-center justify-between pb-3.5 border-b border-[#EAE1D5]">
              <div>
                <h4 className="font-heading text-sm sm:text-base font-extrabold text-[#3A1D1D]">
                  Member Video Guides
                </h4>
                <span className="text-xs font-bold text-[#8C7672]">
                  {activeVideoIndex + 1} / {videos.length}
                </span>
              </div>
              <ChevronDown className="w-4 h-4 text-[#8C7672]" />
            </div>

            {/* Video List (Numbered list with thumbnails like Image 1) */}
            <div className="space-y-2.5 max-h-[580px] overflow-y-auto pr-1">
              {videos.map((vid: any, idx: number) => {
                const isActive = vid.id === activeVideoId;
                const itemNumber = idx + 1;

                return (
                  <div
                    key={vid.id}
                    onClick={() => handleSelectVideo(vid.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleSelectVideo(vid.id);
                      }
                    }}
                    className={`p-2.5 sm:p-3 rounded-2xl border cursor-pointer transition-all duration-200 flex space-x-3 items-center group text-left ${
                      isActive
                        ? 'bg-[#FAF0EB] border-[#7B1131] shadow-xs ring-1 ring-[#7B1131]/30'
                        : 'bg-white border-[#EAE1D5] hover:bg-[#FAF6EE] hover:border-[#C8A45D]'
                    }`}
                  >
                    {/* Index Number on Left (from Image 1) */}
                    <div className="w-5 shrink-0 text-center font-heading font-extrabold text-xs">
                      {isActive ? (
                        <span className="text-[#7B1131]">▶</span>
                      ) : (
                        <span className="text-[#8C7672]">{itemNumber}</span>
                      )}
                    </div>

                    {/* Thumbnail with duration badge on bottom right */}
                    <div className="relative w-20 h-14 rounded-xl overflow-hidden shrink-0 bg-[#240810] shadow-2xs">
                      <img
                        src={vid.thumbnail}
                        alt={vid.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                        {isUnlocked ? (
                          <div className="w-6 h-6 rounded-full bg-white/90 flex items-center justify-center shadow-xs">
                            <Play className="w-3 h-3 text-[#7B1131] fill-[#7B1131] ml-0.5" />
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-[#7B1131]/95 flex items-center justify-center border border-[#C8A45D]/50 shadow-xs">
                            <Lock className="w-2.5 h-2.5 text-[#F5DEB3]" />
                          </div>
                        )}
                      </div>
                      <span className="absolute bottom-1 right-1 bg-black/80 text-[9px] font-bold text-white px-1 py-0.2 rounded-xs">
                        {vid.duration}
                      </span>
                    </div>

                    {/* Title & Category text */}
                    <div className="flex-1 min-w-0">
                      <div className="font-heading font-extrabold text-xs text-[#3A1D1D] group-hover:text-[#7B1131] transition-colors line-clamp-2 leading-snug">
                        {vid.title}
                      </div>
                      <div className="text-[10px] text-[#8C7672] font-semibold mt-0.5">
                        {vid.category}
                      </div>
                      {!isUnlocked && (
                        <div className="text-[10px] text-[#7B1131] font-semibold flex items-center space-x-1 mt-0.5">
                          <Lock className="w-2.5 h-2.5" />
                          <span>Login required</span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick Demo Login Pill for effortless testing */}
            {!isUnlocked && (
              <div className="pt-2 border-t border-[#EAE1D5] text-center">
                <button
                  type="button"
                  onClick={handleFillDemo}
                  className="text-[11px] text-[#8C7672] hover:text-[#7B1131] underline cursor-pointer"
                >
                  Quick Demo: Click here to preview with test credentials
                </button>
              </div>
            )}

          </div>

        </div>

      </div>

      {/* LOGIN / SIGN-UP POPUP MODAL */}
      {showAuthModal && (
        <div 
          className="fixed inset-0 z-50 overflow-y-auto font-sans flex items-center justify-center p-4"
          aria-labelledby="video-auth-modal-title"
          role="dialog"
          aria-modal="true"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-[#3A1D1D]/75 backdrop-blur-xs transition-opacity"
            onClick={() => setShowAuthModal(false)}
          />

          {/* Modal Card */}
          <div className="relative bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 text-left shadow-2xl border border-[#EAE1D5] z-10 max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-[#8C7672] hover:text-[#3A1D1D] hover:bg-[#FAF6EE] transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="text-center space-y-2 mb-6">
              <div className="w-12 h-12 rounded-full bg-[#FAF0EB] text-[#7B1131] mx-auto flex items-center justify-center border border-[#EAC8D2] shadow-xs">
                <Lock className="w-6 h-6 text-[#7B1131]" />
              </div>

              <h3 
                id="video-auth-modal-title"
                className="font-heading text-xl sm:text-2xl font-extrabold text-[#3A1D1D] leading-snug"
              >
                Access SEYOL Video Library
              </h3>

              <p className="text-xs text-[#6E5652] leading-relaxed max-w-sm mx-auto">
                Sign up or log in to unlock full guided video routines on newborn care, prenatal massage, and postpartum recovery.
              </p>
            </div>

            {/* Tab Switcher: Sign Up vs Log In */}
            <div className="flex rounded-xl bg-[#FAF6EE] p-1 border border-[#EAE1D5] mb-5">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  setFormError(null);
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                  authMode === 'signup'
                    ? 'bg-[#7B1131] text-white shadow-xs'
                    : 'text-[#5C4541] hover:text-[#7B1131]'
                }`}
              >
                Sign Up (New Users)
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setFormError(null);
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                  authMode === 'login'
                    ? 'bg-[#7B1131] text-white shadow-xs'
                    : 'text-[#5C4541] hover:text-[#7B1131]'
                }`}
              >
                Log In (Existing)
              </button>
            </div>

            {/* Error Message */}
            {formError && (
              <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center space-x-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                <span>{formError}</span>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmitAuth} className="space-y-4">
              {authMode === 'signup' && (
                <div>
                  <label className="text-xs font-semibold text-[#3A1D1D] block mb-1">
                    Your Full Name
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-[#8C7672] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="e.g. Priya Sundaram"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E0D4C7] focus:outline-none focus:border-[#7B1131] text-xs text-[#3A1D1D] bg-[#FAF6EE]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-[#3A1D1D] block mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#8C7672] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="e.g. name@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E0D4C7] focus:outline-none focus:border-[#7B1131] text-xs text-[#3A1D1D] bg-[#FAF6EE]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-[#3A1D1D] block mb-1">
                  Password
                </label>
                <div className="relative">
                  <KeyRound className="w-4 h-4 text-[#8C7672] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-[#E0D4C7] focus:outline-none focus:border-[#7B1131] text-xs text-[#3A1D1D] bg-[#FAF6EE]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8C7672] hover:text-[#3A1D1D]"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {authMode === 'signup' && (
                <div>
                  <label className="text-xs font-semibold text-[#3A1D1D] block mb-1">
                    Your Current Stage
                  </label>
                  <select
                    value={stageInput}
                    onChange={(e) => setStageInput(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-[#E0D4C7] focus:outline-none focus:border-[#7B1131] text-xs text-[#3A1D1D] bg-[#FAF6EE]"
                  >
                    <option value="Expecting Mother">Expecting Mother (Pregnancy)</option>
                    <option value="Preparing for Birth">Preparing for Birth (3rd Trimester)</option>
                    <option value="Newborn Care">Newborn Care (First 40 Days)</option>
                    <option value="Postpartum Recovery">Postpartum Recovery</option>
                    <option value="Caregiver or Relative">Caregiver or Family Member</option>
                  </select>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-[#7B1131] hover:bg-[#5A0C24] text-white font-bold text-xs tracking-wider transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Processing...</span>
                ) : (
                  <>
                    <Unlock className="w-3.5 h-3.5 text-[#C8A45D]" />
                    <span>{authMode === 'signup' ? 'Create Account & Unlock Library' : 'Log In & Watch'}</span>
                  </>
                )}
              </button>

              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={handleFillDemo}
                  className="text-[11px] text-[#7B1131] hover:underline font-semibold"
                >
                  ⚡ Autofill with test demo account (parent@seyol.com)
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
