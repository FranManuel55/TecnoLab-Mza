import { useEffect, useRef, useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
  order?: number;
  category?: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
}

const CATEGORY_STYLES: Record<string, string> = {
  Precios:    'bg-amber-100 text-amber-800 ring-amber-200/70',
  Tiempos:    'bg-secondary-100 text-secondary-800 ring-secondary-200/70',
  Repuestos:  'bg-violet-100 text-violet-800 ring-violet-200/70',
  Garantía:   'bg-emerald-100 text-emerald-800 ring-emerald-200/70',
  Atención:   'bg-pink-100 text-pink-800 ring-pink-200/70',
  Servicios:  'bg-cyan-100 text-cyan-800 ring-cyan-200/70',
};

function FAQRow({
  item,
  index,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [maxHeight, setMaxHeight] = useState('0px');

  useEffect(() => {
    if (!contentRef.current) return;
    setMaxHeight(isOpen ? `${contentRef.current.scrollHeight}px` : '0px');
  }, [isOpen]);

  const catStyle = item.category && CATEGORY_STYLES[item.category]
    ? CATEGORY_STYLES[item.category]
    : 'bg-gray-100 text-gray-700 ring-gray-200/70';

  return (
    <div
      className={`group rounded-2xl border bg-white/80 backdrop-blur-sm transition-all duration-300 overflow-hidden ${
        isOpen
          ? 'border-secondary/40 shadow-[0_10px_30px_-12px_rgba(25,146,223,0.35)]'
          : 'border-border hover:border-secondary/30'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full px-5 sm:px-6 py-5 flex items-center gap-4 text-left"
        aria-expanded={isOpen}
      >
        <span
          className={`flex-shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-xl text-xs font-bold transition-all ${
            isOpen
              ? 'bg-gradient-to-br from-secondary to-secondary-700 text-white'
              : 'bg-secondary/10 text-secondary-700 group-hover:bg-secondary/15'
          }`}
          style={{ fontFamily: 'var(--font-family-display)' }}
        >
          {String(index + 1).padStart(2, '0')}
        </span>
        <div className="flex-1 min-w-0">
          {item.category && (
            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-bold ring-1 mb-1.5 ${catStyle}`}>
              {item.category}
            </span>
          )}
          <p className="font-semibold text-ink text-base sm:text-[17px] leading-snug">
            {item.question}
          </p>
        </div>
        <span
          className={`flex-shrink-0 w-9 h-9 rounded-full border border-border flex items-center justify-center text-secondary-700 transition-all duration-300 ${
            isOpen ? 'rotate-45 bg-secondary text-white border-secondary' : 'group-hover:bg-secondary/5'
          }`}
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>

      <div
        style={{ maxHeight }}
        className="overflow-hidden transition-[max-height] duration-400 ease-[cubic-bezier(0.22,1,0.36,1)]"
      >
        <div ref={contentRef} className="px-5 sm:px-6 pb-6 pl-[4.75rem] pr-12">
          <p className="text-muted leading-relaxed">{item.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const categories = Array.from(
    new Set(items.map((i) => i.category).filter(Boolean) as string[])
  );

  const filtered = activeCategory
    ? items.filter((i) => i.category === activeCategory)
    : items;

  return (
    <div>
      {categories.length > 1 && (
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <button
            onClick={() => { setActiveCategory(null); setOpenIndex(0); }}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
              activeCategory === null
                ? 'bg-ink text-white shadow-md'
                : 'bg-white text-muted border border-border hover:border-secondary/40 hover:text-ink'
            }`}
          >
            Todas <span className="opacity-60">· {items.length}</span>
          </button>
          {categories.map((cat) => {
            const count = items.filter((i) => i.category === cat).length;
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setOpenIndex(0); }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-ink text-white shadow-md'
                    : 'bg-white text-muted border border-border hover:border-secondary/40 hover:text-ink'
                }`}
              >
                {cat} <span className="opacity-60">· {count}</span>
              </button>
            );
          })}
        </div>
      )}

      <div className="space-y-3">
        {filtered.map((item, index) => (
          <FAQRow
            key={`${item.question}-${index}`}
            item={item}
            index={index}
            isOpen={openIndex === index}
            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
          />
        ))}
      </div>
    </div>
  );
}
