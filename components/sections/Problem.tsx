import { Smartphone, Zap, Search, AlertCircle, FileWarning } from "lucide-react";
import Button from "../ui/Button";

export default function Problem() {
  const leaks = [
    {
      icon: Smartphone,
      title: "Mobile Layout Decay",
      redFlag: "❌ Zooming & tiny text on phones",
      impact: "61% of mobile visitors immediately click away to a competitor's site.",
      metric: "Broken Mobile Experience",
    },
    {
      icon: Zap,
      title: "Speed & Bounce Penalty",
      redFlag: "❌ Website takes 5s+ to load",
      impact: "47% of searchers bounce if a page takes more than 3 seconds to render.",
      metric: "Slow Load Times",
    },
    {
      icon: AlertCircle,
      title: "Lost Clicks (Ghost Buttons)",
      redFlag: "❌ Faded outline action links",
      impact: "Invisible outlines reduce CTA clicks by up to 20% compared to solid buttons.",
      metric: "Hollow Call-to-Actions",
    },
    {
      icon: Search,
      title: "Search Map pack Absence",
      redFlag: "❌ No local schema coding",
      impact: "92% of searchers pick companies displayed on Google's first page maps pack.",
      metric: "Invisible Local Rankings",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white dark:bg-slate-950 border-b border-slate-200/50 dark:border-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Empathy Pitch */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/30 border border-red-200/50 dark:border-red-900/30 text-red-600 dark:text-red-400 font-sans font-semibold text-xs tracking-wide uppercase mb-5">
              <FileWarning className="w-3.5 h-3.5" />
              <span>Conversion Audit</span>
            </div>
            
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight leading-tight mb-6">
              Where Is Your Website Leaking Customers?
            </h2>
            
            <p className="font-sans text-sm sm:text-base text-slate-650 dark:text-slate-350 leading-relaxed mb-6">
              A website isn't just a business card—it is either generating calls or actively driving customers to your competitors. 
            </p>
            
            <p className="font-sans text-sm sm:text-base text-slate-650 dark:text-slate-350 leading-relaxed mb-8">
              We look past visual vanity. We identify specific usability barriers (contrast issues, poor typographic layout, ghost buttons) that prevent local buyers from scheduling calls.
            </p>

            <Button href="#contact" variant="primary" className="shadow-lg shadow-teal-500/10">
              Request a Free Conversion Audit
            </Button>
          </div>

          {/* Right Column: Leakage Scorecard Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {leaks.map((item, index) => {
              const Icon = item.icon;
              return (
                <div 
                  key={index}
                  className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-200/50 dark:border-slate-800/80 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    {/* Top Row Icon & Label */}
                    <div className="flex items-center gap-2 mb-4 text-slate-400">
                      <div className="w-9 h-9 rounded-lg bg-white dark:bg-slate-800 border border-slate-250 dark:border-slate-700/60 flex items-center justify-center text-slate-600 dark:text-slate-300">
                        <Icon className="w-4 h-4 text-red-500" />
                      </div>
                      <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                        {item.metric}
                      </span>
                    </div>

                    <h3 className="font-heading font-extrabold text-base text-slate-900 dark:text-white mb-2">
                      {item.title}
                    </h3>
                    
                    {/* Red flag indicator */}
                    <div className="inline-flex items-center text-[10px] font-sans font-bold text-red-650 bg-red-50 dark:text-red-400 dark:bg-red-950/40 border border-red-100 dark:border-red-900/30 px-2 py-0.5 rounded mb-3">
                      {item.redFlag}
                    </div>

                    <p className="font-sans text-xs text-slate-500 dark:text-slate-405 leading-relaxed">
                      <strong className="text-slate-850 dark:text-slate-300 font-bold block mb-0.5">Impact:</strong>
                      {item.impact}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
