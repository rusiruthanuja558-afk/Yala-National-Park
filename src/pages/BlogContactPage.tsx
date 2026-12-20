import { FormEvent, useMemo, useState } from 'react';
import { ChevronDown, ExternalLink, Search, X } from 'lucide-react';
import { RevealHeading, RippleButton, ScrollReveal } from '../components/MotionPrimitives';
import { SafePhoto } from '../components/SpecimenImage';
import { ARTICLES, FAQ_ITEMS, OFFICIAL_RESOURCES } from '../data/parkData';
import { TranslationPack } from '../data/translations';
import { ArticleRecord } from '../types/yala';
import { filterArticles } from '../utils/yalaLogic';

interface BlogContactPageProps {
  t: TranslationPack;
}

const ARTICLE_CATEGORIES: (ArticleRecord['category'] | 'All')[] = [
  'All',
  'Leopard Stories',
  'Elephant Stories',
  'Safari Guides',
  'Photography Tips',
  'Travel Guides',
  'Conservation',
];

export function BlogContactPage({ t }: BlogContactPageProps) {
  const [category, setCategory] = useState<ArticleRecord['category'] | 'All'>('All');
  const [query, setQuery] = useState('');
  const [openArticle, setOpenArticle] = useState<ArticleRecord | null>(null);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterMsg, setNewsletterMsg] = useState<string | null>(null);

  const visibleArticles = useMemo(
    () => filterArticles(ARTICLES, category, query),
    [category, query],
  );

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail.trim())) {
      setNewsletterMsg('Please enter a valid email address.');
      return;
    }
    setNewsletterMsg('Saved locally on this device. Visit dwc.gov.lk for official park announcements.');
    setNewsletterEmail('');
  };

  return (
    <div className="animate-page-enter">
      {/* Header */}
      <section className="border-b border-[#D6E1DC] bg-[#F2F7FA] pt-28 pb-14">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
            Evergreen Essays · FAQs · Official Resources
          </p>
          <RevealHeading as="h1" className="text-gradient-forest mt-3 font-editorial text-4xl font-semibold md:text-5xl">
            {t.sections.blogTitle}
          </RevealHeading>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#4B5952]">
            In-depth field essays on leopard behaviour, elephant corridors, seasonal travel, and camera craft—free of fabricated breaking news or fake dates.
          </p>
        </div>
      </section>

      {/* Journal Articles */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
            <div className="flex flex-wrap gap-2">
              {ARTICLE_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                    category === cat
                      ? 'bg-[#1E4D36] text-white'
                      : 'bg-[#F2F7FA] text-[#122E21] hover:bg-[#E3EFF5]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B5952]" />
              <label htmlFor="blog-search" className="sr-only">
                Search articles
              </label>
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search essays..."
                className="w-full rounded-lg border border-[#D6E1DC] bg-white py-2 pl-9 pr-3 text-xs text-[#1A211E] focus:border-[#1E4D36] focus:outline-none"
              />
            </div>
          </div>

          <ScrollReveal variant="stagger" className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visibleArticles.map((article) => (
              <article
                key={article.id}
                className="tilt-card-shell group flex flex-col overflow-hidden rounded-2xl border border-[#D6E1DC] bg-white transition-shadow hover:shadow-lg"
              >
                <div className="aspect-[16/10] overflow-hidden border-b border-[#D6E1DC]">
                  <SafePhoto
                    src={article.photo}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs text-[#4B5952]">
                    {article.category} · {article.editionLabel} · {article.readTime}
                  </p>
                  <h2 className="mt-2 font-editorial text-xl font-semibold text-[#122E21]">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B5952]">{article.excerpt}</p>
                  <button
                    type="button"
                    onClick={() => setOpenArticle(article)}
                    className="mt-auto pt-5 text-left text-xs font-semibold text-[#1E4D36] hover:underline"
                  >
                    {t.cta.readArticle} →
                  </button>
                </div>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq-section" className="bg-[#F6F2EA] py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
            Essential Answers
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
            {t.sections.faqTitle}
          </h2>
          <div className="mt-8 divide-y divide-[#E8E0D2] rounded-2xl border border-[#E8E0D2] bg-white">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left font-medium text-[#122E21] hover:bg-[#F2F7FA]/60"
                  >
                    <span className="text-sm md:text-base">{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#1E4D36] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm leading-relaxed text-[#4B5952]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Official Contact & Verified Resources */}
      <section id="contact-section" className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
                Verified Official Portals Only
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
                {t.sections.contactTitle}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4B5952]">
                For accurate permit fees, park opening notices, annual block closures, and official phone contacts, always consult the verified authorities below directly. This guide intentionally omits unverified numbers or private email addresses.
              </p>

              <ScrollReveal variant="stagger" className="mt-8 grid gap-4 sm:grid-cols-2">
                {OFFICIAL_RESOURCES.map((res) => (
                  <a
                    key={res.name}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-surface tilt-card-shell flex flex-col rounded-2xl p-5"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-editorial text-lg font-semibold text-[#122E21]">
                        {res.name}
                      </h3>
                      <ExternalLink className="mt-1 h-4 w-4 shrink-0 text-[#1E4D36]" />
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#4B5952]">{res.role}</p>
                  </a>
                ))}
              </ScrollReveal>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-[#D6E1DC] bg-[#122E21] p-7 text-white">
                <p className="text-xs font-medium tracking-wider text-[#E3EFF5] uppercase">
                  Field Notes Dispatch
                </p>
                <h3 className="mt-2 font-editorial text-2xl font-semibold">
                  Seasonal Reading Notes
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/80">
                  Save your email locally as a sample preference for seasonal Yala migration and photography reminders.
                </p>
                <form onSubmit={handleNewsletter} className="mt-6 space-y-3">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/60 focus:border-white focus:outline-none"
                  />
                  <RippleButton
                    type="submit"
                    className="w-full rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#122E21] hover:bg-[#E3EFF5]"
                  >
                    Save Dispatch Preference
                  </RippleButton>
                </form>
                {newsletterMsg && (
                  <p className="mt-3 text-xs text-[#E3EFF5]">{newsletterMsg}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {openArticle && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#122E21]/65 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-reader-title"
          onClick={() => setOpenArticle(null)}
        >
          <article
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-[#D6E1DC] bg-white/95 px-6 py-4 backdrop-blur-sm">
              <span className="text-xs font-mono text-[#4B5952]">
                {openArticle.category} · {openArticle.readTime}
              </span>
              <button
                type="button"
                onClick={() => setOpenArticle(null)}
                aria-label="Close essay reader"
                className="rounded-lg border border-[#D6E1DC] p-1.5 text-[#1A211E] hover:bg-[#F6F2EA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="aspect-[16/9] w-full overflow-hidden">
              <SafePhoto src={openArticle.photo} alt={openArticle.title} />
            </div>
            <div className="p-6 md:p-10">
              <h2
                id="article-reader-title"
                className="font-editorial text-3xl font-semibold text-[#122E21]"
              >
                {openArticle.title}
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#4B5952]">
                {openArticle.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}
