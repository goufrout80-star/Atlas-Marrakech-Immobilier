# Pages that need i18n updates

## Pattern to add to each page:
1. Import: `import { useI18n } from '@/context/I18nContext';`
2. Hook: `const { t } = useI18n();`
3. Replace hardcoded text with `t('key.path')`

## Pages to update:
- [x] /page.tsx (homepage) - DONE
- [ ] /contact/page.tsx
- [ ] /properties/page.tsx
- [ ] /properties/[id]/page.tsx
- [ ] /calculator/page.tsx
- [ ] /agents/page.tsx
- [ ] /faq/page.tsx
- [ ] /login/page.tsx
- [ ] /valuation/page.tsx
- [ ] /sell/page.tsx
- [ ] /search/page.tsx
- [ ] /guide/renting/page.tsx
- [ ] /guide/selling/page.tsx
- [ ] /resources/page.tsx
- [ ] /dashboard/page.tsx
- [ ] /cookies/page.tsx
- [ ] /privacy-policy/page.tsx
- [ ] /terms-of-service/page.tsx

## Components already using i18n:
- Navbar
- Footer
- LanguageCurrencySwitcher
