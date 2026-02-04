'use client';

import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { useSiteConfig } from '@/context/SiteConfigContext';
import { useI18n } from '@/context/I18nContext';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const { config } = useSiteConfig();
  const { t } = useI18n();

  const quickLinks = [
    { label: t('common.all_properties'), href: '/properties' },
    { label: t('property.for_sale'), href: '/properties?listingType=BUY' },
    { label: t('property.for_rent'), href: '/properties?listingType=RENT' },
    { label: t('common.search'), href: '/search' },
  ];

  const propertyTypes = [
    { label: t('property.house'), href: '/properties?propertyType=HOUSE' },
    { label: t('property.apartment'), href: '/properties?propertyType=APARTMENT' },
    { label: t('property.villa'), href: '/properties?propertyType=VILLA' },
    { label: t('property.commercial'), href: '/properties?propertyType=COMMERCIAL' },
    { label: t('property.land'), href: '/properties?propertyType=LAND' },
  ];

  return (
    <footer className="bg-[#1A1A1A]">
      {/* Gold Accent Bar */}
      <div className="h-1 bg-gradient-to-r from-[#C9A227] via-[#D4AF37] to-[#C9A227]" />
      
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Section - Brand & Newsletter */}
        <div className="py-16 lg:py-20 border-b border-white/10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Brand */}
            <div>
              <Link href="/" className="inline-block mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#C9A227] flex items-center justify-center">
                    <span className="text-white font-display font-bold text-xl">AM</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-display text-2xl text-white leading-tight">Atlas Marrakech</span>
                    <span className="text-xs tracking-[0.2em] text-[#C9A227] uppercase">Immobilier</span>
                  </div>
                </div>
              </Link>
              <p className="text-white/60 leading-relaxed max-w-md mb-8 text-base">
                {t('footer.company_description')}
              </p>
              <div className="flex items-center gap-4">
                {config.socialLinks.filter(link => link.enabled).map((link) => (
                  <a 
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:bg-[#C9A227] hover:text-white hover:border-[#C9A227] transition-all text-sm tracking-wide capitalize"
                  >
                    {link.platform.charAt(0).toUpperCase()}
                  </a>
                ))}
              </div>
            </div>

            {/* Newsletter */}
            <div className="flex flex-col justify-center lg:pl-12">
              <span className="text-[#C9A227] text-xs tracking-[0.3em] uppercase mb-3">{t('footer.stay_updated')}</span>
              <h3 className="font-display text-3xl text-white mb-4">
                {t('footer.newsletter')}
              </h3>
              <p className="text-white/60 text-base mb-6">
                {t('footer.newsletter_description')}
              </p>
              <form className="flex gap-0">
                <input
                  type="email"
                  placeholder={t('footer.enter_email')}
                  className="flex-1 px-5 py-4 bg-white/5 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:border-[#C9A227] transition-colors"
                />
                <button
                  type="submit"
                  className="px-8 py-4 bg-[#C9A227] text-[#1A1A1A] font-semibold text-sm hover:bg-[#D4AF37] transition-colors flex items-center gap-2"
                >
                  {t('footer.subscribe')}
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Middle Section - Links */}
        <div className="py-14 border-b border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16">
            {/* Quick Links */}
            <div>
              <h4 className="text-[#C9A227] text-xs tracking-[0.2em] uppercase mb-6 font-semibold">{t('footer.quick_links')}</h4>
              <ul className="space-y-4">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link 
                      href={link.href} 
                      className="text-white/70 text-sm hover:text-[#C9A227] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Property Types */}
            <div>
              <h4 className="text-[#C9A227] text-xs tracking-[0.2em] uppercase mb-6 font-semibold">{t('common.properties')}</h4>
              <ul className="space-y-4">
                {propertyTypes.map((type) => (
                  <li key={type.href}>
                    <Link 
                      href={type.href} 
                      className="text-white/70 text-sm hover:text-[#C9A227] transition-colors"
                    >
                      {type.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-[#C9A227] text-xs tracking-[0.2em] uppercase mb-6 font-semibold">{t('footer.company')}</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-white/70 text-sm hover:text-[#C9A227] transition-colors">{t('footer.about_us')}</a></li>
                <li><a href="/agents" className="text-white/70 text-sm hover:text-[#C9A227] transition-colors">{t('agents.our_agents')}</a></li>
                <li><a href="/contact" className="text-white/70 text-sm hover:text-[#C9A227] transition-colors">{t('common.contact')}</a></li>
                <li><a href="/faq" className="text-white/70 text-sm hover:text-[#C9A227] transition-colors">{t('common.faq')}</a></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="text-[#C9A227] text-xs tracking-[0.2em] uppercase mb-6 font-semibold">{t('common.contact')}</h4>
              <ul className="space-y-5">
                <li>
                  <a href="#" className="flex items-start gap-3 text-white/70 hover:text-white transition-colors group">
                    <MapPin className="w-5 h-5 mt-0.5 text-[#C9A227]" />
                    <span className="text-sm leading-relaxed">{config.contactAddress}</span>
                  </a>
                </li>
                <li>
                  <a href={`tel:${config.contactPhone.replace(/\s/g, '')}`} className="flex items-center gap-3 text-white/70 hover:text-white transition-colors group">
                    <Phone className="w-5 h-5 text-[#C9A227]" />
                    <span className="text-sm">{config.contactPhone}</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${config.contactEmail}`} className="flex items-center gap-3 text-white/70 hover:text-white transition-colors group">
                    <Mail className="w-5 h-5 text-[#C9A227]" />
                    <span className="text-sm">{config.contactEmail}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section - Copyright */}
        <div className="py-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            &copy; {currentYear} {config.companyName}. {t('footer.all_rights_reserved')}
          </p>
          <div className="flex items-center gap-8 text-sm">
            {config.legalPages.privacyPolicy.enabled && (
              <Link href="/privacy-policy" className="text-white/50 hover:text-[#C9A227] transition-colors">
                {config.legalPages.privacyPolicy.title}
              </Link>
            )}
            {config.legalPages.termsOfService.enabled && (
              <Link href="/terms-of-service" className="text-white/50 hover:text-[#C9A227] transition-colors">
                {config.legalPages.termsOfService.title}
              </Link>
            )}
            {config.legalPages.cookies.enabled && (
              <Link href="/cookies" className="text-white/50 hover:text-[#C9A227] transition-colors">
                {config.legalPages.cookies.title}
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
