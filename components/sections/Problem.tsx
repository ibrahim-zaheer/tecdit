import { AlertTriangle, Smartphone, Sparkles, Search, MessageSquareCode } from "lucide-react";
import Button from "../ui/Button";

export default function Problem() {
  const painPoints = [
    {
      icon: Smartphone,
      title: "Broken on Mobile Devices",
      description: "Over 60% of local searches happen on phones. If your menu or contact info is hard to read or requires zooming, customers will close your site and click your competitor's instead.",
    },
    {
      icon: Search,
      title: "Invisible on Google Maps",
      description: "A beautiful website is useless if no one can find it. If your website isn't structured for local search queries and map packs, neighbors searching for your service won't even know you exist.",
    },
    {
      icon: AlertTriangle,
      title: "Outdated & Embarrassing Layouts",
      description: "Skeptical visitors decide if they trust your business in less than 3 seconds. An outdated, slow layout makes you look out of business—driving away high-value clients before they ever call.",
    },
    {
      icon: MessageSquareCode,
      title: "Disappearing Freelancers",
      description: "We hear it constantly: developers who take weeks to reply, charge hidden fees for simple changes, or completely vanish post-launch. You deserve a local support partner you can actually reach.",
    },
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Aggitated statement */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/30 border border-red-200/50 dark:border-red-900/30 text-red-600 dark:text-red-400 font-sans font-semibold text-xs tracking-wide uppercase mb-5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>We Understand Your Hesitation</span>
            </div>
            
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight leading-tight mb-6">
              Is Your Current Website Costing You Customers?
            </h2>
            
            <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              Most local business owners aren't tech-savvy, and many have been burned by agencies charging thousands of dollars for websites that don't produce a single phone call.
            </p>
            
            <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
              We believe a website should be your hardest-working employee—not a technical headache. We make the entire process clear, transparent, and completely risk-free.
            </p>

            <Button href="#contact" variant="primary" className="shadow-lg shadow-teal-500/10">
              Get an Honest Website Review
            </Button>
          </div>

          {/* Right Column: Pain points grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {painPoints.map((item, index) => {
              const Icon = item.icon;
              return (
                <div 
                  key={index}
                  className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/50 flex items-center justify-center text-slate-700 dark:text-slate-300 mb-4 shadow-sm">
                    <Icon className="w-5 h-5 text-red-500" />
                  </div>
                  <h3 className="font-heading font-bold text-base text-slate-900 dark:text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
