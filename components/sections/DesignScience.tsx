import { Target, Layers, Accessibility, Type, CheckCircle, ArrowRight } from "lucide-react";
import Button from "../ui/Button";

export default function DesignScience() {
  const principles = [
    {
      icon: Layers,
      title: "Visual Hierarchy (No F-Pattern Constraint)",
      description: "We don't count on outdated assumptions like the 'F-pattern'. Instead, we purposefully shape your user's visual journey using varying font weights, sizes, and layout placements to draw their eyes straight to your key messages.",
      badge: "User Flow Roadmap",
      metric: "Guaranteed Focus Control",
    },
    {
      icon: Target,
      title: "High-Contrast Callouts (No Ghost Buttons)",
      description: " Hiding your primary actions in hollow 'ghost' buttons degrades conversion rates. We use solid, tactile, and highly distinct button colors that stand out immediately as physical, clickable elements.",
      badge: "High Click Rates",
      metric: "Solid Action Buttons",
    },
    {
      icon: Accessibility,
      title: "Strict Accessibility (ADA / WCAG)",
      description: "If your website text lacks high color contrast against the background, you exclude visually impaired users and rank lower on Google. We test every palette quantitatively to guarantee ADA compliance.",
      badge: "100% Readable",
      metric: "Contrast Verified",
    },
    {
      icon: Type,
      title: "Scannable Typographic Hierarchy",
      description: "Local visitors scan websites rather than reading them linearly. We pair dramatic, bold headlines (Plus Jakarta Sans) with highly legible body copy (Inter) to make scanning effortless on mobile.",
      badge: "Effortless Scanning",
      metric: "Mobile-First Readability",
    },
  ];

  return (
    <section id="design-science" className="py-20 md:py-28 bg-white dark:bg-slate-950 border-b border-slate-200/50 dark:border-slate-900/50 relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute right-[5%] bottom-[-10%] w-[350px] h-[350px] rounded-full bg-teal-500/5 dark:bg-teal-500/5 blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/40 border border-teal-200/50 dark:border-teal-900/40 text-teal-700 dark:text-teal-300 font-sans font-semibold text-xs tracking-wide uppercase mb-5">
            <span>Our Design Philosophy</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight mb-4">
            Built On Science, Not Guesswork
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300">
            Many freelancers design websites based on personal taste or client preferences. We build layouts engineered around verified user behavior, accessibility, and conversion science.
          </p>
        </div>

        {/* Principles Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {principles.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index}
                className="p-8 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/80 hover:border-slate-350 dark:hover:border-slate-700 transition-all duration-300 flex flex-col md:flex-row gap-6 items-start"
              >
                {/* Icon Column */}
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/60 border border-teal-100 dark:border-teal-900/55 flex items-center justify-center text-teal-600 dark:text-teal-400">
                  <Icon className="w-6 h-6" />
                </div>

                {/* Content Column */}
                <div className="flex-1 flex flex-col justify-between h-full">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="text-[10px] font-sans font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider">
                        {item.badge}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
                      <span className="text-[9px] font-sans font-semibold text-slate-400 dark:text-slate-500 uppercase">
                        {item.metric}
                      </span>
                    </div>

                    <h3 className="font-heading font-extrabold text-lg text-slate-900 dark:text-white mb-3">
                      {item.title}
                    </h3>
                    
                    <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-350 leading-relaxed mb-4">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Authority Banner */}
        <div className="p-8 rounded-2xl bg-slate-900 text-white border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg shadow-slate-900/10">
          <div className="max-w-xl text-center md:text-left">
            <h4 className="font-heading font-bold text-lg mb-1.5">
              Want a site built to work, not just look pretty?
            </h4>
            <p className="font-sans text-xs text-slate-400 leading-relaxed">
              We apply these principles to every single page we launch, ensuring your website turns skeptical visitors into scheduled calls.
            </p>
          </div>
          <Button href="#contact" variant="primary" className="shadow-md shadow-teal-500/20">
            Get Your Free Website Quote
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

      </div>
    </section>
  );
}
