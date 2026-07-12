import { CalendarCheck, PhoneCall, Sparkles } from "lucide-react";
import Button from "../ui/Button";

export default function FinalCta() {
  return (
    <section className="relative py-20 md:py-24 bg-slate-900 dark:bg-slate-950 overflow-hidden text-white border-b border-slate-800">
      {/* Background radial highlight */}
      <div className="absolute top-[-50%] left-[-20%] w-[600px] h-[600px] rounded-full bg-teal-500/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-50%] right-[-20%] w-[600px] h-[600px] rounded-full bg-teal-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center flex flex-col items-center">
        
        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-teal-950 border border-teal-900 text-teal-400 font-sans font-semibold text-xs tracking-wide uppercase mb-6">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>Risk-Free Partnership</span>
        </div>

        {/* Headline */}
        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[1.15] mb-6">
          Ready to Start Winning Customers Online?
        </h2>

        {/* Subheadline */}
        <p className="font-sans text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl leading-relaxed mb-10">
          No credit card required. No high-pressure sales calls. Just a plain-English discussion of your business website goals and an honest, fixed quote.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto items-center justify-center">
          <Button href="#contact" variant="primary" size="lg" className="w-full sm:w-auto shadow-lg shadow-teal-500/20">
            <CalendarCheck className="w-5 h-5 mr-2" />
            Book a Free Consultation
          </Button>
          <Button href="#contact" variant="secondary" size="lg" className="w-full sm:w-auto border-slate-700 text-white hover:bg-slate-800">
            Get a Free Quote
          </Button>
        </div>

        {/* Phone contact */}
        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-slate-400">
          <PhoneCall className="w-3.5 h-3.5 text-teal-400" />
          <span>Or call/text us directly at </span>
          <a href="tel:+1234567890" className="text-white hover:text-teal-400 font-bold underline transition-colors">
            +1 (123) 456-7890
          </a>
        </div>

      </div>
    </section>
  );
}
