import { processSteps } from "../../data/siteData";

export default function Process() {
  return (
    <section id="process" className="py-20 md:py-28 bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight mb-4">
            How We Work (No Surprises)
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300">
            We know working with web designers can be stressful. We follow a clear, step-by-step roadmap so you know exactly what is happening, when it is due, and what you are paying for.
          </p>
        </div>

        {/* Process Roadmap */}
        <div className="relative">
          {/* Horizontal connecting line for desktop */}
          <div className="hidden lg:block absolute top-[45px] left-[10%] right-[10%] h-0.5 bg-slate-200 dark:bg-slate-800 -z-10" />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 lg:gap-8">
            {processSteps.map((step, index) => {
              return (
                <div 
                  key={step.number} 
                  className="flex flex-col items-center lg:items-start text-center lg:text-left relative group"
                >
                  {/* Step Number Circle */}
                  <div className="w-22 h-22 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center mb-6 group-hover:border-teal-500/50 transition-all duration-300 relative">
                    <div className="w-16 h-16 rounded-xl bg-white dark:bg-slate-850 flex items-center justify-center font-heading font-black text-2xl text-teal-600 dark:text-teal-400 shadow-sm border border-slate-100 dark:border-slate-800">
                      {step.number}
                    </div>
                    {/* Pulsing indicator for active step */}
                    {index === 0 && (
                      <span className="absolute top-2 right-2 flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-500"></span>
                      </span>
                    )}
                  </div>

                  {/* Step Content */}
                  <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-3">
                    {step.title}
                  </h3>
                  
                  <p className="font-sans text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs lg:max-w-none">
                    {step.description}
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
