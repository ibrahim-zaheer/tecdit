import { services } from "../../data/siteData";
import { LayoutTemplate, RefreshCw, TrendingUp, ShieldCheck, ArrowRight } from "lucide-react";
import Button from "../ui/Button";

// Map icon string names to corresponding Lucide icons
const iconMap: Record<string, React.ComponentType<any>> = {
  LayoutTemplate,
  RefreshCw,
  TrendingUp,
  ShieldCheck,
};

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-28 bg-slate-50 dark:bg-slate-950/40 border-y border-slate-200/50 dark:border-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight mb-4">
            Services Built to Grow Your Business
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300">
            We focus on fast page speed, mobile compatibility, local SEO rankings, and clean credibility layouts. We do not do complicated packages—everything is tailored to your business.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon] || LayoutTemplate;
            return (
              <div
                key={service.id}
                className="group relative bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-900/5 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/50 border border-teal-100 dark:border-teal-900/50 flex items-center justify-center text-teal-600 dark:text-teal-400 mb-6 group-hover:bg-teal-600 group-hover:text-white group-hover:border-teal-600 transition-all duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>
                
                <div>
                  <a
                    href="#contact"
                    className="inline-flex items-center text-xs font-semibold text-teal-600 dark:text-teal-400 group-hover:text-teal-700 dark:group-hover:text-teal-300 transition-colors"
                  >
                    <span>Request a Free Quote</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mid-Page Call to Action Banner */}
        <div className="bg-slate-900 dark:bg-slate-900/40 rounded-3xl p-8 md:p-12 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-xl text-center md:text-left">
            <h3 className="font-heading font-extrabold text-xl md:text-2xl text-white mb-2">
              Unsure which service is right for your business?
            </h3>
            <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed">
              We provide free, no-obligation consultations. We will review your current website, map out your competitors, and give you honest, plain-English advice.
            </p>
          </div>
          <div className="flex-shrink-0 flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <Button href="#contact" variant="primary" size="md" className="w-full md:w-auto shadow-lg shadow-teal-500/10">
              Book a Free consultation
            </Button>
            <Button href="tel:+1234567890" variant="secondary" size="md" className="w-full md:w-auto border-slate-700 text-white hover:bg-slate-800">
              Call Us Directly
            </Button>
          </div>
        </div>

      </div>
    </section>
  );
}
