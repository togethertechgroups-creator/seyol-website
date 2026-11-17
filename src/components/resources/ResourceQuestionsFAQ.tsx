'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface QuestionItem {
  id: string;
  question: string;
  answer: string;
}

const RESOURCE_QUESTIONS: QuestionItem[] = [
  {
    id: 'how-downloads-work',
    question: 'How do digital downloads and bundle access work after purchasing?',
    answer:
      'Instant access is granted immediately after completing your order. You will receive an instant confirmation email and WhatsApp message with direct download links to high-resolution printable PDFs, checklists, Notion templates, and companion guides. You also retain lifetime access to re-download anytime from your parent portal.',
  },
  {
    id: 'printing-checklists',
    question: 'Can I print the checklists, logs, and wall charts at home?',
    answer:
      'Yes. All SEYOL checklists, daily feeding logs, routine wall posters, and confinement meal templates are formatted in high-resolution standard A4 and US Letter sizes. They are optimized with crisp typography and ink-efficient layouts for easy home printing or professional laminated printouts.',
  },
  {
    id: 'video-library-access',
    question: 'How does access to the SEYOL Video Library work?',
    answer:
      'The SEYOL Video Library is accessible for free simply by creating a parent account or logging in. Once logged in, all guided demonstration videos, setting-up hacks, and educator tutorials unlock instantly across all your desktop, tablet, and mobile devices without any recurring subscription fees.',
  },
  {
    id: 'device-compatibility',
    question: 'Are the digital resources compatible with mobile phones and tablets?',
    answer:
      'Absolutely. All guides and e-books are delivered in universal PDF and digital formats compatible with smartphones (iPhone & Android), iPads, tablets, Kindle readers, and desktop computers without requiring special software.',
  },
  {
    id: 'guidance-with-hands-on',
    question: 'What if I need personal guidance or hands-on support in addition to the guides?',
    answer:
      'Our digital resources are designed to seamlessly complement hands-on care. You can easily transition into one-on-one virtual consultations, book in-home services (such as postpartum massage, infant bath, or confinement nanny care), or enroll in our live interactive parent cohorts.',
  },
  {
    id: 'refund-policy',
    question: 'What is your refund policy for digital resources?',
    answer:
      'Because digital products and downloadable files are delivered instantly upon purchase, digital bundle purchases are generally non-refundable. However, if you experience any technical difficulties or download issues, our support team will assist you immediately to ensure you receive your complete materials.',
  },
];

export const ResourceQuestionsFAQ: React.FC = () => {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const toggleQuestion = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section 
      id="resource-faqs" 
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto w-full space-y-8 font-sans border-b border-[#EAE1D5]/60"
    >
      {/* Centered Heading and Subtitle matching Previous Pages */}
      <div className="text-center space-y-2.5">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-[46px] font-extrabold text-[#3A1D1D] tracking-tight leading-[1.18]">
          Questions Before You{' '}
          <span
            className="italic font-serif text-[#7B1131]"
            style={{ fontFamily: "'Times New Roman', Times, serif" }}
          >
            Purchase or Sign Up?
          </span>
        </h2>
        <p className="font-sans text-sm sm:text-base md:text-lg text-[#55403D] max-w-2xl mx-auto leading-relaxed">
          Everything you need to know about our digital downloads, video library access, printing formats, and ongoing parent support.
        </p>
      </div>

      {/* Accordion Questions List matching Previous Pages */}
      <div className="space-y-3 max-w-4xl mx-auto">
        {RESOURCE_QUESTIONS.map((item) => {
          const isOpen = openIds.includes(item.id);

          return (
            <div
              key={item.id}
              className="bg-white rounded-xl sm:rounded-2xl border border-stone-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.02)] hover:border-stone-300 transition-all duration-200 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => toggleQuestion(item.id)}
                aria-expanded={isOpen}
                className="w-full px-5 py-4 sm:px-6 sm:py-4.5 text-left flex items-center justify-between gap-4 cursor-pointer group"
              >
                <span className="font-heading font-medium text-sm sm:text-base text-stone-900 group-hover:text-[#7B1131] transition-colors leading-snug">
                  {item.question}
                </span>

                <ChevronDown
                  className={`w-4 h-4 sm:w-5 sm:h-5 text-stone-500 group-hover:text-[#7B1131] transition-transform duration-200 flex-shrink-0 ${
                    isOpen ? 'transform rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-[#55403D] leading-relaxed border-t border-stone-100 pt-3.5">
                  <p>{item.answer}</p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
