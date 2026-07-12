import { faqs } from "../../data/siteData";
import FaqAccordion from "../ui/FaqAccordion";
import { HelpCircle } from "lucide-react";

export default function FaqSection() {
  return (
    <section id="faq" className="py-20 md:py-28 bg-white dark:bg-slate-950 border-b border-slate-200/50 dark:border-slate-900/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/30 border border-teal-200/50 dark:border-teal-900/30 text-teal-600 dark:text-teal-400 font-sans font-semibold text-xs tracking-wide uppercase mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300">
            We believe in honest, straightforward answers. If you have a question not listed below, click the contact form or call us directly.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 p-6 md:p-8 shadow-sm">
          {faqs.map((faq) => (
            <FaqAccordion
              key={faq.id}
              id={faq.id}
              question={faq.question}
              answer={faq.answer}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
