import { ShieldCheck, CalendarCheck, HelpCircle, CheckCircle, Zap, Globe, Smartphone, BarChart3 } from "lucide-react";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-slate-50 dark:bg-slate-950/20">
      {/* Background radial highlight */}
      <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] rounded-full bg-teal-500/5 dark:bg-teal-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Benefit Copy & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-teal-50 dark:bg-teal-950/40 border border-teal-200/50 dark:border-teal-900/40 text-teal-700 dark:text-teal-300 font-sans font-semibold text-xs tracking-wide uppercase mb-6 animate-fade-in-up">
              <Zap className="w-3.5 h-3.5" />
              <span>Conversion-First Web Design for Local Business</span>
            </div>

            {/* Headline */}
            <h1 className="font-heading font-black text-4xl sm:text-5xl md:text-6xl text-slate-900 dark:text-white tracking-tight leading-[1.05] mb-6 animate-fade-in-up">
              Get More Customers With a{"  "}
              <span className="text-teal-650 dark:text-teal-400 relative inline-block">
                Website That Actually Works
              </span>
            </h1>

            {/* Subheadline */}
            <p className="font-sans text-base sm:text-lg text-slate-650 dark:text-slate-300 leading-relaxed mb-10 max-w-xl animate-fade-in-up animation-delay-100">
              Stop losing leads to competitors with faster, better-looking sites. We build highly credible, conversion-focused websites that turn local searchers into booking clients—no tech jargon or disappearing freelancers.
            </p>

            {/* CTAs - Utilizing Solid non-ghost buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-stretch sm:items-center animate-fade-in-up animation-delay-200 mb-12">
              <Button href="#contact" variant="primary" size="lg" className="shadow-lg shadow-teal-500/10">
                <CalendarCheck className="w-5 h-5 mr-2" />
                Book a Free Consultation
              </Button>
              <Button href="#contact" variant="secondary" size="lg">
                Get a Free Quote
              </Button>
            </div>

            {/* Micro Trust Indicators */}
            <div className="grid grid-cols-2 gap-4 max-w-md w-full animate-fade-in-up animation-delay-300">
              <div className="flex items-center gap-2 text-xs text-slate-550 dark:text-slate-400">
                <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-450" />
                <span>100% Satisfaction Guarantee</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-550 dark:text-slate-400">
                <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-450" />
                <span>24 Hour Turnaround Response</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual Mockup Showcase (Asymmetrical Eye Guide) */}
          <div className="lg:col-span-5 hidden lg:block animate-fade-in-up animation-delay-200">
            <div className="relative w-full aspect-[4/3] bg-slate-900 rounded-2xl p-4 shadow-2xl border border-slate-800 flex flex-col justify-between overflow-hidden">
              
              {/* Browser Address Bar Chrome */}
              <div className="flex items-center gap-2 border-b border-slate-800 pb-3 mb-4 text-xs text-slate-500">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/60"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/60"></span>
                <div className="ml-2 bg-slate-950 px-3 py-1 rounded-md text-[9px] text-teal-400 flex items-center gap-1.5 w-44">
                  <Globe className="w-3 h-3 opacity-60" />
                  https://yourlocalbusiness.com
                </div>
              </div>

              {/* Mock Page Content layout */}
              <div className="flex-1 flex flex-col justify-between my-2">
                <div>
                  <div className="h-2 w-16 bg-teal-600 rounded-full mb-3"></div>
                  <div className="h-4 w-44 bg-slate-800 rounded-full mb-2"></div>
                  <div className="h-3 w-32 bg-slate-800 rounded-full mb-6"></div>
                  <div className="h-2 w-48 bg-slate-800 rounded-full mb-1.5"></div>
                  <div className="h-2 w-40 bg-slate-800 rounded-full"></div>
                </div>

                <div className="flex gap-2">
                  <div className="h-7 w-20 bg-teal-600 rounded-lg"></div>
                  <div className="h-7 w-16 bg-slate-800 rounded-lg"></div>
                </div>
              </div>

              {/* Floating Stat badging cards (Guiding attention asymmetrical layout) */}
              <div className="absolute right-4 top-16 bg-white dark:bg-slate-850 p-3.5 rounded-xl shadow-lg border border-slate-100 dark:border-slate-800 flex items-center gap-3 animate-bounce-slow">
                <div className="w-8 h-8 rounded-lg bg-teal-50 dark:bg-teal-950 flex items-center justify-center text-teal-600 dark:text-teal-450">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[8px] font-sans text-slate-400 dark:text-slate-500 uppercase tracking-wider">Speed Rating</span>
                  <span className="block font-heading font-black text-xs text-slate-900 dark:text-white">⚡ 0.8s (100%)</span>
                </div>
              </div>

              <div className="absolute left-6 bottom-6 bg-white dark:bg-slate-850 p-3.5 rounded-xl shadow-lg border border-slate-100 dark:border-slate-800 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-teal-555/10 dark:bg-teal-950 flex items-center justify-center text-teal-600 dark:text-teal-400">
                  <BarChart3 className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[8px] font-sans text-slate-400 dark:text-slate-500 uppercase tracking-wider">Leads Conversion</span>
                  <span className="block font-heading font-black text-xs text-slate-900 dark:text-white">📈 +145% Growth</span>
                </div>
              </div>

              {/* Background gradient blur in the mock browser */}
              <div className="absolute bottom-[-10%] right-[-10%] w-32 h-32 rounded-full bg-teal-500/10 blur-xl pointer-events-none" />

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
