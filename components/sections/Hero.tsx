import { ShieldCheck, CalendarCheck, HelpCircle, CheckCircle, Zap } from "lucide-react";
import Button from "../ui/Button";

export default function Hero() {
  /* 
    HEADLINE OPTIONS FOR THE USER:
    1. "Get More Customers With a Website That Actually Works For Your Business" (Currently Active)
    2. "Turn Local Searchers Into Paying Clients With a Website You're Proud to Show Off"
    3. "A High-Converting, Professional Website Built Specifically for Local Businesses"
  */

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-slate-50 dark:bg-slate-950/20">
      {/* Background radial highlight */}
      <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] rounded-full bg-teal-500/5 dark:bg-teal-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/40 border border-teal-200/50 dark:border-teal-900/40 text-teal-700 dark:text-teal-300 font-sans font-semibold text-xs tracking-wide uppercase mb-6 animate-fade-in-up">
            <Zap className="w-3.5 h-3.5" />
            <span>Web Design & Local SEO Built for Growth</span>
          </div>

          {/* Headline */}
          <h1 className="font-heading font-extrabold text-4xl sm:text-5xl md:text-6xl text-slate-900 dark:text-white tracking-tight leading-[1.1] mb-6 animate-fade-in-up">
            Get More Customers With a{" "}
            <span className="text-teal-600 dark:text-teal-400 relative">
              Website That Actually Works
            </span>{" "}
            For Your Business
          </h1>

          {/* Subheadline */}
          <p className="font-sans text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed mb-10 animate-fade-in-up animation-delay-100">
            Stop losing leads to competitors with faster, better-looking sites.
            We build secure, professional websites that make local business owners
            look credible and get the phone ringing—without the tech jargon or disappearing freelancers.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-center justify-center animate-fade-in-up animation-delay-200 mb-16">
            <Button href="#contact" variant="primary" size="lg" className="w-full sm:w-auto shadow-lg shadow-teal-500/10">
              <CalendarCheck className="w-5 h-5 mr-2" />
              Book a Free Consultation
            </Button>
            <Button href="#contact" variant="secondary" size="lg" className="w-full sm:w-auto">
              Get a Free Quote
            </Button>
          </div>

          {/* Trust bar directly below CTA */}
          <div className="w-full border-t border-slate-200 dark:border-slate-800/80 pt-10 animate-fade-in-up animation-delay-300">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-6">
              Our Commitment to Local Businesses
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 max-w-5xl mx-auto">
              {/* Trust Signal 1 */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 text-center sm:text-left px-2">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/40 border border-teal-100 dark:border-teal-900/50 flex items-center justify-center text-teal-600 dark:text-teal-400">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-xs text-slate-800 dark:text-slate-200">
                    100% Satisfaction
                  </h4>
                  <p className="font-sans text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Guaranteed designs
                  </p>
                </div>
              </div>

              {/* Trust Signal 2 */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 text-center sm:text-left px-2">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/40 border border-teal-100 dark:border-teal-900/50 flex items-center justify-center text-teal-600 dark:text-teal-400">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-xs text-slate-800 dark:text-slate-200">
                    24h Response Time
                  </h4>
                  <p className="font-sans text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                    No developer ghosting
                  </p>
                </div>
              </div>

              {/* Trust Signal 3 */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 text-center sm:text-left px-2">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/40 border border-teal-100 dark:border-teal-900/50 flex items-center justify-center text-teal-600 dark:text-teal-400">
                  <HelpCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-xs text-slate-800 dark:text-slate-200">
                    Zero Hidden Fees
                  </h4>
                  <p className="font-sans text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Fixed transparent billing
                  </p>
                </div>
              </div>

              {/* Trust Signal 4 */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3 text-center sm:text-left px-2">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950/40 border border-teal-100 dark:border-teal-900/50 flex items-center justify-center text-teal-600 dark:text-teal-400">
                  <CheckCircle className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-xs text-slate-800 dark:text-slate-200">
                    Built for Small Business
                  </h4>
                  <p className="font-sans text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                    Tailored conversion setup
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
