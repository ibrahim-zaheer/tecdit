import { testimonials } from "../../data/siteData";
import { Quote, MessageSquare } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-slate-50 dark:bg-slate-950/20 border-b border-slate-200/50 dark:border-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-50 dark:bg-teal-950/30 border border-teal-200/50 dark:border-teal-900/30 text-teal-600 dark:text-teal-400 font-sans font-semibold text-xs tracking-wide uppercase mb-4">
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Client Feedback</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight mb-4">
            What Our Clients Say
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Real outcomes from local business owners who trusted us with their online presence.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => {
            return (
              <div
                key={t.id}
                className="relative bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 shadow-sm flex flex-col justify-between"
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-8 text-slate-100 dark:text-slate-800">
                  <Quote className="w-8 h-8 fill-current" />
                </div>

                <div className="relative z-10">
                  {/* Quote Body */}
                  <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 italic">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                </div>

                {/* Author Info */}
                <div className="border-t border-slate-100 dark:border-slate-800 pt-4 flex items-center gap-3">
                  {/* Styled Initial Avatar */}
                  <div className="w-9 h-9 rounded-full bg-teal-550/10 dark:bg-teal-950 text-teal-600 dark:text-teal-400 border border-teal-100 dark:border-teal-900/50 flex items-center justify-center font-heading font-bold text-sm">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-xs text-slate-900 dark:text-white">
                      {t.name}
                    </h3>
                    <p className="font-sans text-[10px] text-slate-400">
                      {t.businessType}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
