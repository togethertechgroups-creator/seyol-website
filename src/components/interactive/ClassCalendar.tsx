'use client';

import React, { useState, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  X,
  ArrowRight,
  CheckCircle2,
  ShoppingCart,
} from 'lucide-react';
import { useCart } from '../../context/CartContext';

type TimeZoneCode = 'SGT' | 'IST' | 'GMT' | 'GST';

interface ClassScheduleTemplate {
  id: string;
  dayOfWeek: number; // 0 = Sun, 1 = Mon, ..., 6 = Sat
  classTitle: string;
  slug: string;
  duration: string;
  isFree: boolean;
  /** SGT anchor hour & minute (24h format) so all timezones derive accurately */
  sgtHour: number;
  sgtMinute: number;
  image: string;
  prices: {
    SGT: number;
    IST: number;
    GMT: number;
    GST: number;
  };
}

interface ResolvedClassSession {
  id: string;
  classTitle: string;
  slug: string;
  duration: string;
  isFree: boolean;
  timeFormatted: string;
  priceAmount: number;
  priceLabel: string;
  dateStr: string;
  image: string;
}

const TIMEZONE_ORDER: TimeZoneCode[] = ['SGT', 'IST', 'GMT', 'GST'];

const TZ_OFFSETS_FROM_SGT_MINUTES: Record<TimeZoneCode, number> = {
  SGT: 0, // UTC+8
  IST: -150, // UTC+5:30 (-2.5h)
  GMT: -480, // UTC+0 (-8h)
  GST: -240, // UTC+4 (-4h)
};

function formatTimeInZone(
  sgtHour: number,
  sgtMinute: number,
  tz: TimeZoneCode,
): string {
  let totalMinutes = sgtHour * 60 + sgtMinute + TZ_OFFSETS_FROM_SGT_MINUTES[tz];
  while (totalMinutes < 0) totalMinutes += 24 * 60;
  totalMinutes = totalMinutes % (24 * 60);
  const hour24 = Math.floor(totalMinutes / 60);
  const min = totalMinutes % 60;
  const period = hour24 >= 12 ? 'pm' : 'am';
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  const minStr = String(min).padStart(2, '0');
  return `${hour12}:${minStr} ${period} ${tz}`;
}

function formatCurrencyForTz(amount: number, tz: TimeZoneCode): string {
  if (amount <= 0) return 'FREE';
  switch (tz) {
    case 'SGT':
      return `S$${amount}`;
    case 'IST':
      return `₹${amount.toLocaleString('en-IN')}`;
    case 'GMT':
      return `£${amount}`;
    case 'GST':
      return `AED ${amount}`;
  }
}

function toYmd(date: Date): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

const WEEKLY_SCHEDULE_TEMPLATES: ClassScheduleTemplate[] = [
  // Sunday (0)
  {
    id: 'sun-postpartum',
    dayOfWeek: 0,
    classTitle: 'Postpartum & Confinement Preparation Class',
    slug: 'postpartum-and-confinement-preparation',
    duration: '2 Hours • In-Person & Online',
    isFree: false,
    sgtHour: 13,
    sgtMinute: 0,
    image: '/images/preparing-postpartum.jpg',
    prices: { SGT: 110, IST: 1500, GMT: 65, GST: 300 },
  },
  {
    id: 'sun-feeding',
    dayOfWeek: 0,
    classTitle: 'Breastfeeding & Bottle Feeding Class',
    slug: 'breastfeeding-and-bottle-feeding-basics',
    duration: '2 Hours • In-Person & Online',
    isFree: false,
    sgtHour: 17,
    sgtMinute: 30,
    image: '/images/preparing-for-baby.jpg',
    prices: { SGT: 110, IST: 1500, GMT: 65, GST: 300 },
  },
  // Monday (1)
  {
    id: 'mon-free-intro',
    dayOfWeek: 1,
    classTitle: 'Prenatal Movement & Comfort Class',
    slug: 'prenatal-movement-and-pelvic-comfort',
    duration: '1 Hour • Online',
    isFree: true,
    sgtHour: 19,
    sgtMinute: 0,
    image: '/images/during-pregnancy.jpg',
    prices: { SGT: 0, IST: 0, GMT: 0, GST: 0 },
  },
  // Tuesday (2)
  {
    id: 'tue-helper',
    dayOfWeek: 2,
    classTitle: 'Family & Helper Newborn Care Class',
    slug: 'partner-and-family-preparation-for-baby',
    duration: '2 Hours • In-Person & Online',
    isFree: false,
    sgtHour: 14,
    sgtMinute: 0,
    image: '/images/learning-family.jpg',
    prices: { SGT: 110, IST: 1500, GMT: 65, GST: 300 },
  },
  // Wednesday (3)
  {
    id: 'wed-movement',
    dayOfWeek: 3,
    classTitle: 'Prenatal Movement & Comfort Class',
    slug: 'prenatal-movement-and-pelvic-comfort',
    duration: '1 Hour • In-Person & Online',
    isFree: false,
    sgtHour: 19,
    sgtMinute: 30,
    image: '/images/during-pregnancy.jpg',
    prices: { SGT: 80, IST: 1200, GMT: 48, GST: 220 },
  },
  // Friday (5)
  {
    id: 'fri-nutrition',
    dayOfWeek: 5,
    classTitle: 'Pregnancy & Postpartum Nutrition Class',
    slug: 'pregnancy-to-postpartum-traditional-nourishment',
    duration: '2 Hours • Online',
    isFree: true,
    sgtHour: 18,
    sgtMinute: 30,
    image: '/images/sey-ingredients.jpg',
    prices: { SGT: 0, IST: 0, GMT: 0, GST: 0 },
  },
  // Saturday (6)
  {
    id: 'sat-baby-massage',
    dayOfWeek: 6,
    classTitle: 'Traditional Baby Massage & Bath Class',
    slug: 'traditional-baby-massage-and-bath-workshop',
    duration: '2 Hours • In-Person & Online',
    isFree: false,
    sgtHour: 11,
    sgtMinute: 30,
    image: '/images/training-infant-massage.jpg',
    prices: { SGT: 110, IST: 1500, GMT: 65, GST: 300 },
  },
  {
    id: 'sat-newborn-care',
    dayOfWeek: 6,
    classTitle: 'Newborn Care Class for New Parents',
    slug: 'newborn-care-essentials-for-modern-parents',
    duration: '2 Hours • In-Person & Online',
    isFree: false,
    sgtHour: 14,
    sgtMinute: 30,
    image: '/images/training-newborn-care.jpg',
    prices: { SGT: 110, IST: 1500, GMT: 65, GST: 300 },
  },
  {
    id: 'sat-birth-prep',
    dayOfWeek: 6,
    classTitle: 'Birth Preparation Class',
    slug: 'preparing-for-birth-with-seyol',
    duration: '4 Hours • In-Person & Online',
    isFree: false,
    sgtHour: 17,
    sgtMinute: 0,
    image: '/images/training-maternity-support.jpg',
    prices: { SGT: 180, IST: 2200, GMT: 105, GST: 490 },
  },
  // Note: Thursday (dayOfWeek 4) intentionally has no classes scheduled so parents can see/test Waitlist & View Next Class!
];

const STAGE_OPTIONS = [
  'Planning Before Pregnancy',
  'Currently Pregnant',
  'Preparing for Birth',
  'Already Delivered',
  'Baby Already Born',
  'Others',
];

const COUNTRY_CODES = [
  { code: '+65', label: 'SG (+65)' },
  { code: '+91', label: 'IN (+91)' },
  { code: '+971', label: 'UAE (+971)' },
  { code: '+44', label: 'UK (+44)' },
  { code: '+60', label: 'MY (+60)' },
  { code: '+61', label: 'AU (+61)' },
  { code: '+1', label: 'US (+1)' },
];

type RegistrationModalState =
  | { open: false }
  | { open: true; mode: 'free'; session: ResolvedClassSession }
  | { open: true; mode: 'paid'; session: ResolvedClassSession }
  | { open: true; mode: 'waitlist' };

export const ClassCalendar: React.FC = () => {
  const { addToCart, openCart } = useCart();

  // Initialize cleanly to today's actual current week & date
  const todayRef = useMemo(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const currentWeekSunday = useMemo(() => {
    const d = new Date(todayRef);
    d.setDate(d.getDate() - d.getDay());
    return d;
  }, [todayRef]);

  const [weekOffset, setWeekOffset] = useState<number>(0);
  const [selectedDateStr, setSelectedDateStr] = useState<string>(() =>
    toYmd(new Date()),
  );
  // Default Timezone: SGT
  const [activeTimeZone, setActiveTimeZone] = useState<TimeZoneCode>('SGT');

  // Registration & Waitlist Modal State
  const [modalState, setModalState] = useState<RegistrationModalState>({
    open: false,
  });
  const [fullName, setFullName] = useState('');
  const [countryCode, setCountryCode] = useState('+65');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [learningGoal, setLearningGoal] = useState('');
  const [stage, setStage] = useState('');
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [marketingConsent, setMarketingConsent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const resetFormFields = () => {
    setFullName('');
    setCountryCode(activeTimeZone === 'IST' ? '+91' : activeTimeZone === 'GMT' ? '+44' : activeTimeZone === 'GST' ? '+971' : '+65');
    setWhatsapp('');
    setEmail('');
    setCity('');
    setLearningGoal('');
    setStage('');
    setTermsAccepted(false);
    setMarketingConsent(false);
    setSubmitError(null);
    setSubmitSuccess(false);
  };

  const openRegistrationModal = (
    nextState:
      | { open: true; mode: 'free'; session: ResolvedClassSession }
      | { open: true; mode: 'paid'; session: ResolvedClassSession }
      | { open: true; mode: 'waitlist' },
  ) => {
    resetFormFields();
    setModalState(nextState);
  };

  const closeModal = () => {
    setModalState({ open: false });
    resetFormFields();
  };

  // Current 7 days for active week
  const weekDays = useMemo(() => {
    const start = new Date(currentWeekSunday);
    start.setDate(start.getDate() + weekOffset * 7);

    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
      const dateStr = toYmd(d);
      const hasClasses = WEEKLY_SCHEDULE_TEMPLATES.some(
        (t) => t.dayOfWeek === d.getDay(),
      );
      days.push({
        date: d,
        dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: d.getDate(),
        dateStr,
        hasClasses,
      });
    }
    return days;
  }, [currentWeekSunday, weekOffset]);

  // Month/Year header derived from selected date or week midpoint
  const monthYearHeading = useMemo(() => {
    const parts = selectedDateStr.split('-').map(Number);
    const d =
      parts.length === 3
        ? new Date(parts[0], parts[1] - 1, parts[2])
        : weekDays[3]?.date || todayRef;
    return d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
  }, [selectedDateStr, weekDays, todayRef]);

  // Formatted selected date: e.g. "Wednesday, 11 November"
  const { formattedSelectedDate, selectedWeekday, selectedDayMonth } = useMemo(() => {
    const parts = selectedDateStr.split('-').map(Number);
    const d =
      parts.length === 3
        ? new Date(parts[0], parts[1] - 1, parts[2])
        : todayRef;
    const weekday = d.toLocaleDateString('en-US', { weekday: 'long' });
    const day = d.getDate();
    const month = d.toLocaleDateString('en-US', { month: 'long' });
    return {
      formattedSelectedDate: `${weekday}, ${day} ${month}`,
      selectedWeekday: weekday,
      selectedDayMonth: `${day} ${month}`,
    };
  }, [selectedDateStr, todayRef]);

  // Daily classes resolved in active timezone & currency
  const dailySchedules: ResolvedClassSession[] = useMemo(() => {
    const parts = selectedDateStr.split('-').map(Number);
    const d =
      parts.length === 3
        ? new Date(parts[0], parts[1] - 1, parts[2])
        : todayRef;
    const dow = d.getDay();

    return WEEKLY_SCHEDULE_TEMPLATES.filter((t) => t.dayOfWeek === dow).map((t) => {
      const amount = t.isFree ? 0 : t.prices[activeTimeZone];
      return {
        id: `${t.id}-${selectedDateStr}`,
        classTitle: t.classTitle,
        slug: t.slug,
        duration: t.duration,
        isFree: t.isFree,
        timeFormatted: formatTimeInZone(t.sgtHour, t.sgtMinute, activeTimeZone),
        priceAmount: amount,
        priceLabel: t.isFree
          ? 'FREE CLASS'
          : `PAID CLASS - ${formatCurrencyForTz(amount, activeTimeZone)}`,
        dateStr: selectedDateStr,
        image: t.image,
      };
    });
  }, [selectedDateStr, activeTimeZone, todayRef]);

  // Jump to the next upcoming date that has scheduled classes
  const handleViewNextClass = () => {
    const parts = selectedDateStr.split('-').map(Number);
    const startDate =
      parts.length === 3
        ? new Date(parts[0], parts[1] - 1, parts[2])
        : todayRef;

    for (let offset = 1; offset <= 14; offset++) {
      const candidate = new Date(
        startDate.getFullYear(),
        startDate.getMonth(),
        startDate.getDate() + offset,
      );
      const hasClass = WEEKLY_SCHEDULE_TEMPLATES.some(
        (t) => t.dayOfWeek === candidate.getDay(),
      );
      if (hasClass) {
        const diffDays = Math.floor(
          (candidate.getTime() - currentWeekSunday.getTime()) / (1000 * 60 * 60 * 24),
        );
        const nextWeekOffset = Math.max(0, Math.min(4, Math.floor(diffDays / 7)));
        setWeekOffset(nextWeekOffset);
        setSelectedDateStr(toYmd(candidate));
        return;
      }
    }
  };

  const handleRegistrationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalState.open) return;

    setSubmitError(null);

    if (!stage) {
      setSubmitError('Please select which option best describes your stage now.');
      return;
    }
    if (!termsAccepted) {
      setSubmitError('Please agree to the Terms & Conditions and Privacy Policy.');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        mode: modalState.mode,
        classTitle:
          modalState.mode === 'waitlist'
            ? 'SEYOL Class Waitlist'
            : modalState.session.classTitle,
        scheduleDate: modalState.mode === 'waitlist' ? '' : selectedDayMonth,
        scheduleDay: modalState.mode === 'waitlist' ? '' : selectedWeekday,
        scheduleTime:
          modalState.mode === 'waitlist' ? '' : modalState.session.timeFormatted,
        timezone: activeTimeZone,
        fullName: fullName.trim(),
        countryCode,
        whatsapp: whatsapp.trim(),
        email: email.trim(),
        city: city.trim(),
        learningGoal: learningGoal.trim(),
        stage,
        termsAccepted,
        marketingConsent,
      };

      const res = await fetch('/api/classes/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Registration failed. Please check your details.');
      }

      // Section 9: Paid Class adds item to Cart and proceeds to payment checkout drawer
      if (modalState.mode === 'paid') {
        const s = modalState.session;
        const tpl = WEEKLY_SCHEDULE_TEMPLATES.find((t) =>
          s.id.startsWith(t.id),
        );
        const cartCurrency: 'SGD' | 'INR' =
          activeTimeZone === 'IST' ? 'INR' : 'SGD';
        const cartAmount =
          cartCurrency === 'INR'
            ? tpl?.prices.IST || s.priceAmount
            : tpl?.prices.SGT || s.priceAmount;

        addToCart({
          id: s.id,
          title: s.classTitle,
          price: cartAmount,
          currency: cartCurrency,
          volumeOrType: `${formattedSelectedDate} • ${s.timeFormatted}`,
          image: s.image || '/images/training-maternity-support.jpg',
          isDigital: true,
        });
        closeModal();
        openCart();
        return;
      }

      setSubmitSuccess(true);
    } catch (err: any) {
      setSubmitError(err.message || 'Unable to complete registration. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto font-sans bg-white rounded-2xl sm:rounded-3xl border border-[#EAE1D5] shadow-warm-md p-6 sm:p-10 text-[#2D2422]">
      {/* ── Stretched Full-Width Timezone Selection Bar (Exact Order: SGT, IST, GMT, GST) ── */}
      <div className="w-full pb-6 border-b border-[#F0E8DE]">
        <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FAF6EE] p-2 sm:p-2.5 rounded-2xl border border-[#EAE1D5]">
          <div className="flex items-center gap-2 px-2">
            <Globe className="w-4 h-4 text-[#7B1131] shrink-0" />
            <span className="text-xs font-heading font-bold text-[#3A1D1D]">
              Select Your Time Zone
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5 flex-1 sm:max-w-lg">
            {TIMEZONE_ORDER.map((tz) => (
              <button
                key={tz}
                type="button"
                onClick={() => setActiveTimeZone(tz)}
                className={`w-full py-2 px-3 rounded-xl text-xs font-heading font-bold transition-all cursor-pointer ${
                  activeTimeZone === tz
                    ? 'bg-[#7B1131] text-white shadow-xs'
                    : 'bg-white/70 text-[#5C504D] hover:bg-white hover:text-[#7B1131] border border-[#EAE1D5]/60'
                }`}
              >
                {tz}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Calendar Navigation Header (< Month YYYY >) ── */}
      <div className="py-6">
        <div className="flex items-center justify-between max-w-xs mx-auto mb-6">
          <button
            type="button"
            onClick={() => {
              if (weekOffset > 0) {
                const nextOffset = weekOffset - 1;
                setWeekOffset(nextOffset);
                const base = new Date(currentWeekSunday);
                base.setDate(base.getDate() + nextOffset * 7);
                setSelectedDateStr(toYmd(base));
              }
            }}
            disabled={weekOffset === 0}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
              weekOffset === 0
                ? 'text-[#D1C7BD] cursor-not-allowed'
                : 'text-[#2D2422] hover:bg-[#FAF6EE]'
            }`}
            aria-label="Previous week"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="font-heading font-bold text-base sm:text-lg text-[#2D2422]">
            {monthYearHeading}
          </span>

          <button
            type="button"
            onClick={() => {
              if (weekOffset < 4) {
                const nextOffset = weekOffset + 1;
                setWeekOffset(nextOffset);
                const base = new Date(currentWeekSunday);
                base.setDate(base.getDate() + nextOffset * 7);
                setSelectedDateStr(toYmd(base));
              }
            }}
            disabled={weekOffset === 4}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
              weekOffset === 4
                ? 'text-[#D1C7BD] cursor-not-allowed'
                : 'text-[#2D2422] hover:bg-[#FAF6EE]'
            }`}
            aria-label="Next week"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* ── 7-Day Week Strip ── */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2 max-w-xl mx-auto text-center">
          {weekDays.map((day) => {
            const isSelected = selectedDateStr === day.dateStr;

            return (
              <button
                key={day.dateStr}
                type="button"
                onClick={() => setSelectedDateStr(day.dateStr)}
                className="flex flex-col items-center py-2 px-1 rounded-2xl transition-all cursor-pointer group"
              >
                <span className="text-xs sm:text-[13px] font-medium text-[#7D706D] mb-1.5">
                  {day.dayName}
                </span>

                <div
                  className={`w-9 h-11 sm:w-10 sm:h-12 rounded-xl flex flex-col items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-[#7B1131] text-white font-extrabold shadow-sm'
                      : 'text-[#2D2422] hover:bg-[#FAF6EE] font-semibold'
                  }`}
                >
                  <span className="text-sm sm:text-base leading-none">{day.dayNum}</span>
                  <span
                    className={`w-1 h-1 rounded-full mt-1 ${
                      isSelected
                        ? 'bg-white'
                        : day.hasClasses
                          ? 'bg-[#7B1131]'
                          : 'opacity-0'
                    }`}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Date Headline: "Classes on Weekday, Day Month" ── */}
      <div className="pt-4 pb-3">
        <h3 className="font-heading font-bold text-sm sm:text-base text-[#2D2422]">
          Classes on {formattedSelectedDate}
        </h3>
      </div>

      {/* ── Class Listing Container (3-Column Grid Layout OR Section 10 Empty State) ── */}
      <div className="border border-[#EAE1D5] rounded-xl overflow-hidden bg-white shadow-2xs divide-y divide-[#EAE1D5]">
        {dailySchedules.length === 0 ? (
          <div className="py-12 px-6 text-center space-y-4">
            <h4 className="font-heading font-extrabold text-lg sm:text-xl text-[#7B1131]">
              No Classes Scheduled for This Date
            </h4>
            <p className="text-xs sm:text-sm text-[#5C504D] max-w-md mx-auto leading-relaxed">
              Explore our upcoming class dates or join the waitlist to be notified when new classes become available.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleViewNextClass}
                className="px-6 py-2.5 rounded-xl bg-[#FAF6EE] hover:bg-[#F2ECE1] text-[#7B1131] border border-[#7B1131]/30 font-heading font-bold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                View Next Class
              </button>
              <button
                type="button"
                onClick={() => openRegistrationModal({ open: true, mode: 'waitlist' })}
                className="px-6 py-2.5 rounded-xl bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm transition-colors cursor-pointer shadow-xs"
              >
                Join Class Waitlist
              </button>
            </div>
          </div>
        ) : (
          dailySchedules.map((item) => (
            <div
              key={item.id}
              className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-[#FAF9F5] transition-colors"
            >
              {/* Column 1: Tag Above Time + Chosen Timezone Time Only */}
              <div className="md:col-span-4 space-y-1.5 text-left">
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-md text-[10px] font-heading font-extrabold uppercase tracking-wider ${
                    item.isFree
                      ? 'bg-[#E6F4EA] text-[#1E6F3D] border border-[#B7DFC3]'
                      : 'bg-[#F5E4EA] text-[#7B1131] border border-[#E2CCD3]'
                  }`}
                >
                  {item.priceLabel}
                </span>
                <div className="font-heading font-extrabold text-base sm:text-lg text-[#2D2422]">
                  {item.timeFormatted}
                </div>
              </div>

              {/* Column 2: Class Title + Smaller Duration Below */}
              <div className="md:col-span-5 space-y-1 text-left">
                <h4 className="font-heading font-bold text-base sm:text-lg text-[#2D2422] leading-snug">
                  {item.classTitle}
                </h4>
                <p className="font-sans text-xs text-[#6E5652]">{item.duration}</p>
              </div>

              {/* Column 3: Registration Button */}
              <div className="md:col-span-3 flex md:justify-end">
                <button
                  type="button"
                  onClick={() =>
                    openRegistrationModal({
                      open: true,
                      mode: item.isFree ? 'free' : 'paid',
                      session: item,
                    })
                  }
                  className="w-full md:w-auto px-6 py-3 rounded-xl bg-[#7B1131] hover:bg-[#600D26] text-white font-heading font-bold text-xs sm:text-sm tracking-wide transition-all shadow-xs hover:scale-105 active:scale-95 cursor-pointer text-center whitespace-nowrap"
                >
                  Register Now
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ── Sections 8, 9 & 10: Free / Paid / Waitlist Registration Modal ── */}
      {modalState.open && (
        <div className="fixed inset-0 z-50 overflow-y-auto font-sans">
          <div
            className="fixed inset-0 bg-[#2D0411]/65 backdrop-blur-sm"
            onClick={closeModal}
          />

          <div className="min-h-full flex items-center justify-center p-4 sm:p-6">
            <div
              className="relative bg-[#FAF6EE] rounded-3xl max-w-xl w-full p-6 sm:p-8 text-left shadow-2xl border border-[#EAE1D5] animate-fadeIn"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close Registration Form"
                className="absolute top-5 right-5 p-2 rounded-full text-[#6E5652] hover:text-[#7B1131] hover:bg-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {submitSuccess ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#7B1131]/10 text-[#7B1131] mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-[#7B1131]">
                    {modalState.mode === 'waitlist'
                      ? 'You Are on the Waitlist'
                      : 'Free Registration Confirmed'}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C504D] max-w-md mx-auto leading-relaxed">
                    Your registration confirmation and class access details will be shared via WhatsApp and email.
                  </p>
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="px-7 py-3 rounded-xl bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm cursor-pointer"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Modal Title */}
                  <div className="space-y-1 pr-8">
                    <h3 className="font-heading text-2xl font-extrabold text-[#3A1D1D]">
                      {modalState.mode === 'waitlist'
                        ? 'Join the Class Waitlist'
                        : modalState.mode === 'free'
                          ? 'Register for Your Free Class'
                          : 'Register for Your Class'}
                    </h3>
                    {modalState.mode === 'waitlist' && (
                      <p className="text-xs sm:text-sm text-[#5C504D] leading-relaxed">
                        Be among the first to receive upcoming class dates and priority registration details.
                      </p>
                    )}
                  </div>

                  {/* Soft Pink Class Information Box (Shown for Free & Paid only; hidden on Waitlist) */}
                  {modalState.mode !== 'waitlist' && (
                    <div className="rounded-2xl bg-[#F5E4EA] border border-[#E2CCD3] p-4 space-y-1 text-xs text-[#3A1D1D]">
                      <div className="font-heading font-extrabold text-sm text-[#7B1131]">
                        {modalState.session.classTitle}
                      </div>
                      <div className="font-sans text-[#552734] font-medium">
                        {selectedWeekday}, {selectedDayMonth} • {modalState.session.timeFormatted}
                      </div>
                    </div>
                  )}

                  {/* Form */}
                  <form onSubmit={handleRegistrationSubmit} className="space-y-4 text-xs">
                    {/* Stage Selector */}
                    <div>
                      <label className="block font-heading font-bold text-[11px] uppercase tracking-wider text-[#3A1D1D] mb-2">
                        WHICH BEST DESCRIBES YOUR STAGE NOW? *
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {STAGE_OPTIONS.map((opt) => (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setStage(opt)}
                            className={`py-2 px-3 rounded-xl border text-left transition-colors font-medium text-xs cursor-pointer ${
                              stage === opt
                                ? 'bg-[#7B1131] text-white border-[#7B1131] font-bold'
                                : 'bg-white text-[#3A1D1D] border-[#EAE1D5] hover:border-[#7B1131]/50'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Full Name */}
                    <div>
                      <label className="block font-semibold text-[#3A1D1D] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EAE1D5] text-[#3A1D1D] focus:outline-none focus:ring-1 focus:ring-[#7B1131] text-xs"
                      />
                    </div>

                    {/* WhatsApp (with country code) & Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold text-[#3A1D1D] mb-1">
                          WhatsApp *
                        </label>
                        <div className="flex gap-1.5">
                          <select
                            aria-label="Country code"
                            value={countryCode}
                            onChange={(e) => setCountryCode(e.target.value)}
                            className="px-2 py-2.5 rounded-xl bg-white border border-[#EAE1D5] text-[#3A1D1D] text-xs focus:outline-none focus:ring-1 focus:ring-[#7B1131] shrink-0"
                          >
                            {COUNTRY_CODES.map((c) => (
                              <option key={c.code} value={c.code}>
                                {c.label}
                              </option>
                            ))}
                          </select>
                          <input
                            type="tel"
                            required
                            value={whatsapp}
                            onChange={(e) => setWhatsapp(e.target.value)}
                            className="w-full px-3 py-2.5 rounded-xl bg-white border border-[#EAE1D5] text-[#3A1D1D] focus:outline-none focus:ring-1 focus:ring-[#7B1131] text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block font-semibold text-[#3A1D1D] mb-1">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EAE1D5] text-[#3A1D1D] focus:outline-none focus:ring-1 focus:ring-[#7B1131] text-xs"
                        />
                      </div>
                    </div>

                    {/* City (Optional) & What Would You Like to Learn? (Optional) */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-semibold text-[#3A1D1D] mb-1">
                          City
                        </label>
                        <input
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EAE1D5] text-[#3A1D1D] focus:outline-none focus:ring-1 focus:ring-[#7B1131] text-xs"
                        />
                      </div>
                      <div>
                        <label className="block font-semibold text-[#3A1D1D] mb-1">
                          What Would You Like to Learn?
                        </label>
                        <input
                          type="text"
                          value={learningGoal}
                          onChange={(e) => setLearningGoal(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#EAE1D5] text-[#3A1D1D] focus:outline-none focus:ring-1 focus:ring-[#7B1131] text-xs"
                        />
                      </div>
                    </div>

                    {/* Two Consent Checkboxes */}
                    <div className="space-y-2.5 pt-1">
                      <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#3A1D1D] leading-snug">
                        <input
                          type="checkbox"
                          required
                          checked={termsAccepted}
                          onChange={(e) => setTermsAccepted(e.target.checked)}
                          className="mt-0.5 rounded border-[#EAE1D5] text-[#7B1131] focus:ring-[#7B1131]"
                        />
                        <span>
                          I agree to the Terms &amp; Conditions and Privacy Policy.
                        </span>
                      </label>

                      <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#5C504D] leading-snug">
                        <input
                          type="checkbox"
                          checked={marketingConsent}
                          onChange={(e) => setMarketingConsent(e.target.checked)}
                          className="mt-0.5 rounded border-[#EAE1D5] text-[#7B1131] focus:ring-[#7B1131]"
                        />
                        <span>
                          I would like to receive updates about future SEYOL classes and resources. (Optional)
                        </span>
                      </label>
                    </div>

                    {submitError && (
                      <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold">
                        {submitError}
                      </div>
                    )}

                    {/* Submit Button */}
                    <div className="pt-2 space-y-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3.5 px-5 rounded-xl bg-[#7B1131] hover:bg-[#5A0C24] text-white font-heading font-bold text-xs sm:text-sm tracking-wide shadow-warm-sm transition-all flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <span>Processing...</span>
                        ) : modalState.mode === 'paid' ? (
                          <>
                            <ShoppingCart className="w-4 h-4 text-[#E8C574]" />
                            <span>Add to Cart</span>
                          </>
                        ) : modalState.mode === 'waitlist' ? (
                          <>
                            <span>Join the Class Waitlist</span>
                            <ArrowRight className="w-4 h-4 text-[#E8C574]" />
                          </>
                        ) : (
                          <>
                            <span>Confirm Free Registration</span>
                            <ArrowRight className="w-4 h-4 text-[#E8C574]" />
                          </>
                        )}
                      </button>

                      <p className="text-[11px] text-[#6E5652] text-center leading-relaxed">
                        Your registration confirmation and class access details will be shared via WhatsApp and email.
                      </p>
                    </div>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ClassCalendar;
