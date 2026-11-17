'use client';

import React, { useState, useMemo, useRef, useEffect } from 'react';
import Link from 'next/link';
import { 
  ChevronLeft, 
  ChevronRight, 
  ChevronDown,
  Clock, 
  Globe, 
  MapPin, 
  Users, 
  Calendar as CalendarIcon,
  CheckCircle2,
  Check,
  Filter
} from 'lucide-react';
import { useQuickEnquiry } from '../../context/QuickEnquiryContext';

interface ClassScheduleItem {
  id: string;
  classTitle: string;
  dateStr: string; // YYYY-MM-DD
  timeIST: string;
  timeSGT: string;
  timeGST: string;
  timeGMT: string;
  mode: string;
  duration: string;
  cost: number;
  costNote: string;
  instructor: string;
  seatsLeft: number;
  totalSeats: number;
}

const SCHEDULE_DATA: ClassScheduleItem[] = [
  // Wednesday, Nov 11, 2026
  {
    id: 'sch-nov-11-1',
    classTitle: 'Prenatal Movement & Comfort Class',
    dateStr: '2026-11-11',
    timeIST: '5:00 pm IST',
    timeSGT: '7:30 pm SGT',
    timeGST: '3:30 pm GST',
    timeGMT: '11:30 am GMT',
    mode: 'Live Interactive Online (Zoom HD)',
    duration: '1.5 hrs',
    cost: 1200,
    costNote: 'Per Participant',
    instructor: 'Ms Jemma Francis',
    seatsLeft: 7,
    totalSeats: 15,
  },

  // Friday, Nov 13, 2026
  {
    id: 'sch-nov-13-1',
    classTitle: 'Pregnancy & Postpartum Nutrition Class',
    dateStr: '2026-11-13',
    timeIST: '4:00 pm IST',
    timeSGT: '6:30 pm SGT',
    timeGST: '2:30 pm GST',
    timeGMT: '10:30 am GMT',
    mode: 'Live Interactive Online (Zoom HD)',
    duration: '2.0 hrs',
    cost: 1500,
    costNote: 'Couple Pass',
    instructor: 'Ms Jemma Francis',
    seatsLeft: 6,
    totalSeats: 20,
  },

  // Saturday, Nov 14, 2026 (Default Selected Date)
  {
    id: 'sch-nov-14-1',
    classTitle: 'Traditional Baby Massage & Bath Class',
    dateStr: '2026-11-14',
    timeIST: '9:00 am IST',
    timeSGT: '11:30 am SGT',
    timeGST: '7:30 am GST',
    timeGMT: '3:30 am GMT',
    mode: 'In-Person Studio (Chennai) & Live Online',
    duration: '2.5 hrs',
    cost: 1800,
    costNote: 'Couple Pass',
    instructor: 'Ms Jemma Francis',
    seatsLeft: 4,
    totalSeats: 12,
  },
  {
    id: 'sch-nov-14-2',
    classTitle: 'Newborn Care Class for New Parents',
    dateStr: '2026-11-14',
    timeIST: '10:15 am IST',
    timeSGT: '12:45 pm SGT',
    timeGST: '8:45 am GST',
    timeGMT: '4:45 am GMT',
    mode: 'Live Interactive Online (Zoom HD)',
    duration: '2.0 hrs',
    cost: 1500,
    costNote: 'Couple Pass',
    instructor: 'Ms Janet Francis',
    seatsLeft: 5,
    totalSeats: 20,
  },
  {
    id: 'sch-nov-14-3',
    classTitle: 'Birth Preparation Class',
    dateStr: '2026-11-14',
    timeIST: '3:30 pm IST',
    timeSGT: '6:00 pm SGT',
    timeGST: '2:00 pm GST',
    timeGMT: '10:00 am GMT',
    mode: 'In-Person Studio (Chennai) & Live Online',
    duration: '3.0 hrs',
    cost: 2200,
    costNote: 'Couple Pass',
    instructor: 'Ms Janet Francis',
    seatsLeft: 3,
    totalSeats: 12,
  },

  // Sunday, Nov 15, 2026
  {
    id: 'sch-nov-15-1',
    classTitle: 'Postpartum & Confinement Preparation Class',
    dateStr: '2026-11-15',
    timeIST: '10:30 am IST',
    timeSGT: '1:00 pm SGT',
    timeGST: '9:00 am GST',
    timeGMT: '5:00 am GMT',
    mode: 'Live Interactive Online & Studio',
    duration: '2.5 hrs',
    cost: 1800,
    costNote: 'Couple Pass',
    instructor: 'Ms Jemma Francis',
    seatsLeft: 4,
    totalSeats: 12,
  },
  {
    id: 'sch-nov-15-2',
    classTitle: 'Breastfeeding & Bottle Feeding Class',
    dateStr: '2026-11-15',
    timeIST: '3:00 pm IST',
    timeSGT: '5:30 pm SGT',
    timeGST: '1:30 pm GST',
    timeGMT: '9:30 am GMT',
    mode: 'Live Interactive Online (Zoom HD)',
    duration: '2.0 hrs',
    cost: 1500,
    costNote: 'Couple Pass',
    instructor: 'Ms Janet Francis',
    seatsLeft: 8,
    totalSeats: 20,
  },

  // Saturday, Nov 21, 2026
  {
    id: 'sch-nov-21-1',
    classTitle: 'Traditional Baby Massage & Bath Class',
    dateStr: '2026-11-21',
    timeIST: '9:30 am IST',
    timeSGT: '12:00 pm SGT',
    timeGST: '8:00 am GST',
    timeGMT: '4:00 am GMT',
    mode: 'In-Person Studio (Chennai) & Live Online',
    duration: '2.5 hrs',
    cost: 1800,
    costNote: 'Couple Pass',
    instructor: 'Ms Jemma Francis',
    seatsLeft: 6,
    totalSeats: 12,
  },
  {
    id: 'sch-nov-21-2',
    classTitle: 'Birth, Newborn Care & Postpartum Preparation Package',
    dateStr: '2026-11-21',
    timeIST: '1:30 pm IST',
    timeSGT: '4:00 pm SGT',
    timeGST: '12:00 pm GST',
    timeGMT: '8:00 am GMT',
    mode: 'Hybrid Studio & Online',
    duration: '7.5 hrs (Multi-Class Pass)',
    cost: 4500,
    costNote: 'Couple Pass (3 Masterclasses)',
    instructor: 'Ms Janet & Ms Jemma Francis',
    seatsLeft: 4,
    totalSeats: 10,
  },

  // Sunday, Nov 22, 2026
  {
    id: 'sch-nov-22-1',
    classTitle: 'Family & Helper Newborn Care Class',
    dateStr: '2026-11-22',
    timeIST: '11:00 am IST',
    timeSGT: '1:30 pm SGT',
    timeGST: '9:30 am GST',
    timeGMT: '5:30 am GMT',
    mode: 'Live Interactive Online & Studio',
    duration: '2.5 hrs',
    cost: 1800,
    costNote: 'Up to 3 Learners',
    instructor: 'Ms Janet Francis',
    seatsLeft: 5,
    totalSeats: 15,
  },

  // Saturday, Nov 28, 2026
  {
    id: 'sch-nov-28-1',
    classTitle: 'Premium Birth, Newborn Care & Postpartum Nutrition Package',
    dateStr: '2026-11-28',
    timeIST: '10:00 am IST',
    timeSGT: '12:30 pm SGT',
    timeGST: '8:30 am GST',
    timeGMT: '4:30 am GMT',
    mode: 'Hybrid Studio & Online',
    duration: '9.5 hrs (Full Suite)',
    cost: 5800,
    costNote: 'Couple Pass (4 Masterclasses)',
    instructor: 'Ms Janet & Ms Jemma Francis',
    seatsLeft: 3,
    totalSeats: 8,
  },
];

export const ClassCalendar: React.FC = () => {
  // Current week state: weekIndex 0 is Nov 8 - Nov 14; weekIndex 1 is Nov 15 - Nov 21; weekIndex 2 is Nov 22 - Nov 28
  const [weekOffset, setWeekOffset] = useState<number>(0);
  const [selectedDateStr, setSelectedDateStr] = useState<string>('2026-11-14');
  const [serviceFilter, setServiceFilter] = useState<string>('all');
  const [activeTimeZone, setActiveTimeZone] = useState<'IST' | 'SGT' | 'GST' | 'GMT'>('IST');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { openEnquiry } = useQuickEnquiry();

  // Close custom dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Weeks for November 2026
  const weekDays = useMemo(() => {
    // Base Sunday for week 0: Nov 8, 2026
    const baseDate = new Date(2026, 10, 8 + weekOffset * 7);
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate() + i);
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      const dateStr = `${yyyy}-${mm}-${dd}`;
      const hasClasses = SCHEDULE_DATA.some(s => s.dateStr === dateStr);
      days.push({
        dayName: d.toLocaleDateString('en-US', { weekday: 'short' }),
        dayNum: d.getDate(),
        dateStr,
        hasClasses
      });
    }
    return days;
  }, [weekOffset]);

  // Unique service titles for filter dropdown
  const uniqueClassTitles = useMemo(() => {
    return Array.from(new Set(SCHEDULE_DATA.map(s => s.classTitle)));
  }, []);

  // Filter schedules for the selected date and service filter
  const dailySchedules = useMemo(() => {
    return SCHEDULE_DATA.filter(item => {
      if (item.dateStr !== selectedDateStr) return false;
      if (serviceFilter !== 'all' && item.classTitle !== serviceFilter) return false;
      return true;
    });
  }, [selectedDateStr, serviceFilter]);

  // Formatted selected date text e.g. "Saturday, 14 November" (exact match to reference image)
  const formattedSelectedDate = useMemo(() => {
    const parts = selectedDateStr.split('-');
    const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    const weekday = d.toLocaleDateString('en-US', { weekday: 'long' });
    const day = d.getDate();
    const month = d.toLocaleDateString('en-US', { month: 'long' });
    return `${weekday}, ${day} ${month}`;
  }, [selectedDateStr]);

  return (
    <div className="w-full max-w-5xl mx-auto font-sans bg-white rounded-2xl sm:rounded-3xl border border-[#EAE1D5] shadow-warm-md p-6 sm:p-10 text-[#2D2422]">
      
      {/* ── Top Header & Service Filter (Custom SEYOL Dropdown) ── */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-[#F0E8DE]">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-[#5C504D]">
          <span className="font-semibold text-[#8A7B78]">Filter by:</span>
          
          <div className="relative inline-block" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className={`flex items-center justify-between gap-2.5 bg-[#FAF6EE] border text-[#2D2422] font-bold text-xs sm:text-sm py-2 px-3.5 rounded-xl cursor-pointer transition-all shadow-2xs hover:bg-[#F3ECE1] ${
                dropdownOpen ? 'border-[#7B1131] ring-1 ring-[#7B1131]/20' : 'border-[#EAE1D5]'
              }`}
            >
              <span className="truncate max-w-[210px] sm:max-w-[260px]">
                {serviceFilter === 'all' ? 'Service (All)' : serviceFilter}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-[#8A7B78] transition-transform duration-200 ${
                  dropdownOpen ? 'rotate-180 text-[#7B1131]' : ''
                }`}
              />
            </button>

            {/* Custom SEYOL Dropdown Popover */}
            {dropdownOpen && (
              <div className="absolute left-0 top-full mt-2 z-40 w-[290px] sm:w-[340px] max-h-[320px] overflow-y-auto bg-white rounded-2xl border border-[#EAE1D5] shadow-[0_16px_40px_rgba(58,29,29,0.16)] p-2 space-y-1 animate-fadeIn">
                <button
                  type="button"
                  onClick={() => {
                    setServiceFilter('all');
                    setDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                    serviceFilter === 'all'
                      ? 'bg-[#FAF5F7] text-[#7B1131] font-bold'
                      : 'text-[#2D2422] hover:bg-[#FAF6EE] hover:text-[#7B1131]'
                  }`}
                >
                  <span>Service (All)</span>
                  {serviceFilter === 'all' && <Check className="w-3.5 h-3.5 text-[#7B1131] shrink-0" />}
                </button>

                {uniqueClassTitles.map((title) => {
                  const isSelected = serviceFilter === title;
                  return (
                    <button
                      key={title}
                      type="button"
                      onClick={() => {
                        setServiceFilter(title);
                        setDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                        isSelected
                          ? 'bg-[#FAF5F7] text-[#7B1131] font-bold'
                          : 'text-[#2D2422] hover:bg-[#FAF6EE] hover:text-[#7B1131]'
                      }`}
                    >
                      <span className="truncate pr-2">{title}</span>
                      {isSelected && <Check className="w-3.5 h-3.5 text-[#7B1131] shrink-0" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Time Zone Display Switcher */}
        <div className="flex items-center gap-1.5 bg-[#FAF6EE] p-1 rounded-xl border border-[#EAE1D5] text-xs">
          <Globe className="w-3.5 h-3.5 text-[#8A7B78] ml-1.5" />
          <span className="text-[11px] font-semibold text-[#8A7B78] hidden sm:inline mr-1">Timezone:</span>
          {(['IST', 'SGT', 'GST', 'GMT'] as const).map((tz) => (
            <button
              key={tz}
              onClick={() => setActiveTimeZone(tz)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer ${
                activeTimeZone === tz
                  ? 'bg-[#7B1131] text-white shadow-2xs'
                  : 'text-[#5C504D] hover:text-[#7B1131]'
              }`}
            >
              {tz}
            </button>
          ))}
        </div>
      </div>

      {/* ── Calendar Navigation Header (< November 2026 >) ── */}
      <div className="py-6">
        <div className="flex items-center justify-between max-w-xs mx-auto mb-6">
          <button
            onClick={() => {
              if (weekOffset > 0) {
                setWeekOffset(weekOffset - 1);
                // select Sunday of previous week
                const base = new Date(2026, 10, 8 + (weekOffset - 1) * 7);
                const mm = String(base.getMonth() + 1).padStart(2, '0');
                const dd = String(base.getDate()).padStart(2, '0');
                setSelectedDateStr(`${base.getFullYear()}-${mm}-${dd}`);
              }
            }}
            disabled={weekOffset === 0}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
              weekOffset === 0 ? 'text-[#D1C7BD] cursor-not-allowed' : 'text-[#2D2422] hover:bg-[#FAF6EE]'
            }`}
            aria-label="Previous week"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="font-heading font-bold text-base sm:text-lg text-[#2D2422]">
            November 2026
          </span>

          <button
            onClick={() => {
              if (weekOffset < 2) {
                setWeekOffset(weekOffset + 1);
                // select Sunday of next week
                const base = new Date(2026, 10, 8 + (weekOffset + 1) * 7);
                const mm = String(base.getMonth() + 1).padStart(2, '0');
                const dd = String(base.getDate()).padStart(2, '0');
                setSelectedDateStr(`${base.getFullYear()}-${mm}-${dd}`);
              }
            }}
            disabled={weekOffset === 2}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
              weekOffset === 2 ? 'text-[#D1C7BD] cursor-not-allowed' : 'text-[#2D2422] hover:bg-[#FAF6EE]'
            }`}
            aria-label="Next week"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* ── 7-Day Week Strip (Matching Reference Image) ── */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2 max-w-xl mx-auto text-center">
          {weekDays.map((day) => {
            const isSelected = selectedDateStr === day.dateStr;

            return (
              <button
                key={day.dateStr}
                onClick={() => setSelectedDateStr(day.dateStr)}
                className="flex flex-col items-center py-2 px-1 rounded-2xl transition-all cursor-pointer group"
              >
                {/* Day of Week Label */}
                <span className="text-xs sm:text-[13px] font-medium text-[#7D706D] mb-1.5">
                  {day.dayName}
                </span>

                {/* Day Number (Selected is highlighted in maroon pill with white dot) */}
                <div
                  className={`w-9 h-11 sm:w-10 sm:h-12 rounded-xl flex flex-col items-center justify-center transition-all ${
                    isSelected
                      ? 'bg-[#7B1131] text-white font-extrabold shadow-sm'
                      : 'text-[#2D2422] hover:bg-[#FAF6EE] font-semibold'
                  }`}
                >
                  <span className="text-sm sm:text-base leading-none">{day.dayNum}</span>
                  {/* Subtle dot indicator */}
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

      {/* ── Availability Headline (Matching Reference Image) ── */}
      <div className="pt-4 pb-3">
        <h3 className="font-heading font-bold text-sm sm:text-base text-[#2D2422]">
          Availability for {formattedSelectedDate}
        </h3>
      </div>

      {/* ── Class Availability Table Container (Matching Reference Image) ── */}
      <div className="border border-[#EAE1D5] rounded-xl overflow-hidden bg-white shadow-2xs divide-y divide-[#EAE1D5]">
        {dailySchedules.length === 0 ? (
          <div className="py-12 px-6 text-center space-y-3">
            <p className="text-sm font-semibold text-[#5C504D]">
              No scheduled cohort on this date.
            </p>
            <p className="text-xs text-[#8A7B78] max-w-md mx-auto">
              Cohorts for this week run on <strong>Wednesday, Friday, Saturday, and Sunday</strong>. You can also book a custom date for your family.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setSelectedDateStr('2026-11-14')}
                className="px-4 py-2 rounded-lg bg-[#FAF6EE] hover:bg-[#F2ECE1] text-[#7B1131] border border-[#7B1131]/30 font-bold text-xs transition-colors cursor-pointer"
              >
                View Saturday, 14 Nov Cohorts
              </button>
            </div>
          </div>
        ) : (
          dailySchedules.map((item) => {
            // Primary display time based on selected timezone
            let primaryTime = item.timeIST;
            if (activeTimeZone === 'SGT') primaryTime = item.timeSGT;
            if (activeTimeZone === 'GST') primaryTime = item.timeGST;
            if (activeTimeZone === 'GMT') primaryTime = item.timeGMT;

            return (
              <div
                key={item.id}
                className="p-4 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#FAF9F5] transition-colors"
              >
                {/* ── Left & Middle Details: Time, Class Title, Mode, Duration, Cost ── */}
                <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6 flex-1">
                  
                  {/* Time Column (with other timezones subtext) */}
                  <div className="sm:w-36 shrink-0 space-y-1">
                    <div className="font-heading font-extrabold text-base sm:text-lg text-[#2D2422]">
                      {primaryTime}
                    </div>
                    {/* Time in Different Time Zones */}
                    <div className="text-[11px] text-[#8A7B78] leading-tight space-y-0.5">
                      {activeTimeZone !== 'IST' && <div>{item.timeIST}</div>}
                      {activeTimeZone !== 'SGT' && <div>{item.timeSGT}</div>}
                      {activeTimeZone !== 'GST' && <div>{item.timeGST}</div>}
                      {activeTimeZone !== 'GMT' && <div>{item.timeGMT}</div>}
                    </div>
                  </div>

                  {/* Class Title */}
                  <div className="flex-1 flex items-center">
                    <h4 className="font-heading font-bold text-base sm:text-lg text-[#2D2422] leading-snug">
                      {item.classTitle}
                    </h4>
                  </div>

                </div>

                {/* ── Right Column: ‘Register Now’ Button (Maroon Styling) ── */}
                <div className="shrink-0 self-start sm:self-auto pt-2 md:pt-0">
                  <button
                    onClick={() =>
                      openEnquiry({
                        classTitle: `${item.classTitle} (${formattedSelectedDate} • ${item.timeIST})`,
                      })
                    }
                    className="w-full sm:w-auto px-7 py-3 rounded-xl bg-[#7B1131] hover:bg-[#600D26] text-white font-heading font-bold text-xs sm:text-sm tracking-wide transition-all shadow-xs hover:scale-105 active:scale-95 cursor-pointer text-center"
                  >
                    Register Now
                  </button>
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
};

export default ClassCalendar;