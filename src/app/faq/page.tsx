'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Search, MessageCircle, Phone, Mail } from 'lucide-react';
import Link from 'next/link';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { useI18n } from '@/context/I18nContext';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQCategory {
  title: string;
  items: FAQItem[];
}

function FAQAccordion({ item, isOpen, onClick }: { item: FAQItem; isOpen: boolean; onClick: () => void }) {
  return (
    <div className="border-b border-[#EDE9E3]">
      <button
        onClick={onClick}
        className="w-full py-5 flex items-center justify-between text-left hover:text-[#8B1538] transition-colors"
      >
        <span className="font-medium text-[#1A1A1A] pr-8">{item.question}</span>
        <ChevronDown className={`w-5 h-5 text-[#8B1538] flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-[#7D8471] leading-relaxed">{item.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const { t } = useI18n();

  const faqData: FAQCategory[] = [
    {
      title: t('faq.category_buying'),
      items: [
        { question: t('faq.buying_q1'), answer: t('faq.buying_a1') },
        { question: t('faq.buying_q2'), answer: t('faq.buying_a2') },
        { question: t('faq.buying_q3'), answer: t('faq.buying_a3') },
        { question: t('faq.buying_q4'), answer: t('faq.buying_a4') },
      ]
    },
    {
      title: t('faq.category_selling'),
      items: [
        { question: t('faq.selling_q1'), answer: t('faq.selling_a1') },
        { question: t('faq.selling_q2'), answer: t('faq.selling_a2') },
        { question: t('faq.selling_q3'), answer: t('faq.selling_a3') },
        { question: t('faq.selling_q4'), answer: t('faq.selling_a4') },
      ]
    },
    {
      title: t('faq.category_renting'),
      items: [
        { question: t('faq.renting_q1'), answer: t('faq.renting_a1') },
        { question: t('faq.renting_q2'), answer: t('faq.renting_a2') },
        { question: t('faq.renting_q3'), answer: t('faq.renting_a3') },
        { question: t('faq.renting_q4'), answer: t('faq.renting_a4') },
      ]
    },
    {
      title: t('faq.category_working'),
      items: [
        { question: t('faq.working_q1'), answer: t('faq.working_a1') },
        { question: t('faq.working_q2'), answer: t('faq.working_a2') },
        { question: t('faq.working_q3'), answer: t('faq.working_a3') },
        { question: t('faq.working_q4'), answer: t('faq.working_a4') },
      ]
    },
  ];

  const toggleItem = (categoryTitle: string, questionIndex: number) => {
    const key = `${categoryTitle}-${questionIndex}`;
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const filteredFAQ = faqData.map(category => ({
    ...category,
    items: category.items.filter(item =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category =>
    activeCategory ? category.title === activeCategory : category.items.length > 0
  );

  return (
    <div className="min-h-screen bg-[#FDFCFA]">
      <Navbar />
      
      <main className="pt-20">
        {/* Hero */}
        <section className="py-16 lg:py-24 bg-[#1A1A1A]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[#8B1538] text-xs tracking-[0.3em] uppercase mb-4 block"
            >
              {t('faq.help_center')}
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-6"
            >
              {t('faq.frequently_asked_questions')}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/60 max-w-2xl mx-auto text-lg mb-8"
            >
              {t('faq.hero_description')}
            </motion.p>

            {/* Search */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="max-w-xl mx-auto relative"
            >
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7D8471]" />
              <input
                type="text"
                placeholder={t('faq.search_placeholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border border-[#EDE9E3] text-[#1A1A1A] focus:outline-none focus:border-[#8B1538] transition-colors"
              />
            </motion.div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-6 border-b border-[#EDE9E3] bg-white sticky top-[72px] z-40">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap gap-2 justify-center">
              <button
                onClick={() => setActiveCategory(null)}
                className={`px-4 py-2 text-sm font-medium transition-colors ${
                  activeCategory === null
                    ? 'bg-[#8B1538] text-white'
                    : 'bg-[#F8F6F3] text-[#4A4A4A] hover:bg-[#EDE9E3]'
                }`}
              >
                {t('faq.all_categories')}
              </button>
              {faqData.map((category) => (
                <button
                  key={category.title}
                  onClick={() => setActiveCategory(category.title)}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    activeCategory === category.title
                      ? 'bg-[#8B1538] text-white'
                      : 'bg-[#F8F6F3] text-[#4A4A4A] hover:bg-[#EDE9E3]'
                  }`}
                >
                  {category.title}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            {filteredFAQ.length === 0 ? (
              <div className="text-center py-16">
                <Search className="w-12 h-12 text-[#7D8471] mx-auto mb-4" />
                <h3 className="font-display text-xl text-[#1A1A1A] mb-2">{t('faq.no_results')}</h3>
                <p className="text-[#7D8471] mb-6">
                  {t('faq.no_results_description')}
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory(null);
                  }}
                  className="px-6 py-3 bg-[#8B1538] text-white font-medium hover:bg-[#6B0F2B] transition-colors"
                >
                  {t('faq.clear_search')}
                </button>
              </div>
            ) : (
              filteredFAQ.map((category) => (
                <div key={category.title} className="mb-16">
                  <h2 className="font-display text-2xl text-[#1A1A1A] mb-6 pb-4 border-b border-[#EDE9E3]">
                    {category.title}
                  </h2>
                  <div className="bg-white border border-[#EDE9E3]">
                    {category.items.map((item, idx) => (
                      <FAQAccordion
                        key={idx}
                        item={item}
                        isOpen={openItems[`${category.title}-${idx}`] || false}
                        onClick={() => toggleItem(category.title, idx)}
                      />
                    ))}
                  </div>
                </div>
              ))
            )}

            {/* Still Need Help */}
            <div className="mt-16 pt-12 border-t border-[#EDE9E3] text-center">
              <h3 className="font-display text-xl text-[#1A1A1A] mb-4">{t('faq.still_need_help')}</h3>
              <p className="text-[#7D8471] mb-8 max-w-2xl mx-auto">
                {t('faq.still_need_help_description')}
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#8B1538] text-white font-medium hover:bg-[#6B0F2B] transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  {t('faq.contact_us')}
                </Link>
                <a
                  href="tel:+212524430000"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#EDE9E3] text-[#1A1A1A] font-medium hover:border-[#8B1538] transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  +212 524 43 00 00
                </a>
                <a
                  href="mailto:support@palaisrouge.ma"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#EDE9E3] text-[#1A1A1A] font-medium hover:border-[#8B1538] transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  {t('faq.email_support')}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}