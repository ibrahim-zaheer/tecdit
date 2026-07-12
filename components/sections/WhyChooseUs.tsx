import { ShieldCheck, CalendarCheck, HelpCircle, CheckCircle, Flame, HeartHandshake, Eye, Key } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      icon: HeartHandshake,
      title: "Plain English, No Tech Jargon",
      description: "We don't try to impress you with confusing acronyms (like DNS, API, or CDN). We explain everything clearly so you know exactly what you're getting and why.",
    },
    {
      icon: CalendarCheck,
      title: "Fixed Timelines, No Surprises",
      description: "We agree on a strict launch date and flat price before any work begins. We work fast to deliver on time, keeping your business schedule completely protected.",
    },
    {
      icon: Key,
      title: "You Own Your Website",
      description: "Unlike many agencies who host websites on proprietary builders that lock you in, you own 100% of your website code, assets, domain name, and hosting accounts.",
    },
    {
      icon: ShieldCheck,
      title: "Local Support You Can Reach",
      description: "No dealing with overseas chat tickets or automated robots. If you have an update or issue, you call or text us directly, and we handle it within 24 hours.",
    },
    {
      icon: Flame,
      title: "Blazing Fast Page Load Speed",
      description: "Built using Next.js (the same framework used by Netflix and TikTok). Your site loads instantly, improving Google rankings and keeping visitors from bouncing.",
    },
    {
      icon: Eye,
      title: "No Sleazy Sales, Honest Quotes",
      description: "We are local developers, not salesmen. If you don't need a feature, we will tell you straight out to save you money. We only suggest setups that generate revenue.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white dark:bg-slate-950 border-b border-slate-200/50 dark:border-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight mb-4">
            An Agency Built on Trust & Transparency
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300">
            We know local business owners are skeptical of web designers. Here is why working with TECDIT is different from standard freelancers and agency setups.
          </p>
        </div>

        {/* Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {points.map((point, index) => {
            const Icon = point.icon;
            return (
              <div 
                key={index}
                className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900/50 transition-colors"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-teal-50 dark:bg-teal-950/50 border border-teal-100 dark:border-teal-900/50 flex items-center justify-center text-teal-600 dark:text-teal-400">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white mb-2">
                    {point.title}
                  </h3>
                  <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {point.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
