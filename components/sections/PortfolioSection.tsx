"use client";

import { useState } from "react";
import { projects, Project, ClientCaseStudy, ConceptProject, RedesignProject } from "../../data/siteData";
import BeforeAfterSlider from "../ui/BeforeAfterSlider";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import { Sparkles, Calendar, TrendingUp, CheckCircle, ArrowRight, Layers, FileText } from "lucide-react";

export default function PortfolioSection() {
  const [activeTab, setActiveTab] = useState<"all" | "client" | "concept" | "redesign">("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  // Filter projects based on the active tab
  const filteredProjects = projects.filter((project) => {
    if (activeTab === "all") return true;
    return project.type === activeTab;
  });

  const handleOpenDetails = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseDetails = () => {
    setSelectedProject(null);
  };

  // Helper to render the styled layout for Concept & Client cards
  const renderCardMockImage = (project: Project) => {
    const isClient = project.type === "client";
    const bgGradient = isClient 
      ? "from-slate-900 via-slate-800 to-slate-950"
      : "from-slate-800 via-slate-900 to-teal-950";

    return (
      <div className={`relative w-full aspect-[16/10] bg-gradient-to-br ${bgGradient} rounded-t-xl overflow-hidden border-b border-slate-200 dark:border-slate-800 flex flex-col justify-between p-6 select-none`}>
        {/* Browser Chrome Header */}
        <div className="flex items-center gap-1.5 border-b border-slate-700/50 pb-3 text-xs text-slate-400">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
          <div className="ml-4 bg-slate-800/80 px-2.5 py-0.5 rounded text-[9px] text-teal-400 tracking-wide">
            {project.title.toLowerCase().replace(/[^a-z0-9]/g, "")}.com
          </div>
        </div>

        {/* Mock Screen Content */}
        <div className="my-auto py-2">
          <div className="text-[10px] font-semibold text-teal-400 tracking-wider uppercase mb-1.5">
            {project.niche} Website Setup
          </div>
          <h4 className="font-heading font-bold text-lg text-white leading-tight line-clamp-2">
            {project.title}
          </h4>
          <p className="font-sans text-[11px] text-slate-400 line-clamp-2 leading-relaxed mt-1.5">
            {project.type === "concept" ? (project as ConceptProject).tagline : "A professional Next.js website optimized for local leads and search visibility."}
          </p>
        </div>

        {/* Card bottom details */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-800/50 text-[10px] text-slate-400">
          <span className="flex items-center gap-1 font-medium">
            <CheckCircle className="w-3.5 h-3.5 text-teal-500" />
            Next.js + Tailwind
          </span>
          {isClient && (
            <span className="bg-teal-950 text-teal-400 font-bold px-2 py-0.5 rounded border border-teal-900/50">
              {(project as ClientCaseStudy).metric}
            </span>
          )}
        </div>
      </div>
    );
  };

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-slate-50 dark:bg-slate-950/20 border-b border-slate-200/50 dark:border-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 dark:text-white tracking-tight mb-4">
            Our Work Speaks For Itself
          </h2>
          <p className="font-sans text-sm sm:text-base text-slate-600 dark:text-slate-300">
            We are transparent about what is real vs. mockup. Use the filters below to distinguish between live client websites, niche demo blueprints, and redesign case concepts.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="flex flex-wrap gap-2 p-1.5 bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200/50 dark:border-slate-800/80">
            {[
              { id: "all", name: "All Work" },
              { id: "client", name: "Client Work" },
              { id: "concept", name: "Concepts / Demos" },
              { id: "redesign", name: "Redesigns" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 text-xs sm:text-sm font-heading font-semibold rounded-lg transition-all duration-200 cursor-pointer ${
                  activeTab === tab.id
                    ? "bg-teal-600 text-white shadow-md shadow-teal-500/10"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </div>
        </div>

        {/* Grid of Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {filteredProjects.map((project) => {
            // Render Redesign cards differently (they embed the before/after slider directly)
            if (project.type === "redesign") {
              const redesign = project as RedesignProject;
              return (
                <div
                  key={project.id}
                  className="flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 p-6"
                >
                  {/* Card Title & Label */}
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <span className="inline-flex items-center gap-1 text-[9px] font-bold tracking-wider uppercase text-amber-700 bg-amber-50 dark:text-amber-300 dark:bg-amber-950/40 px-2 py-0.5 rounded border border-amber-200/50 dark:border-amber-900/40">
                        Redesign Concept
                      </span>
                      <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mt-1.5">
                        {redesign.title}
                      </h3>
                    </div>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-sans font-medium">
                      {redesign.niche}
                    </span>
                  </div>

                  {/* Slider comparison */}
                  <BeforeAfterSlider
                    id={redesign.id}
                    beforeImage={redesign.beforeImage}
                    afterImage={redesign.afterImage}
                    beforeCaption={redesign.beforeCaption}
                    afterCaption={redesign.afterCaption}
                    niche={redesign.niche}
                    title={redesign.title}
                  />

                  {/* Actions */}
                  <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    <button
                      onClick={() => handleOpenDetails(project)}
                      className="inline-flex items-center text-xs font-semibold text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 cursor-pointer"
                    >
                      <Layers className="w-3.5 h-3.5 mr-1" />
                      View Improvements Details
                    </button>
                    <a
                      href="#contact"
                      className="text-xs font-heading font-bold text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white flex items-center gap-1"
                    >
                      Free quote
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            }

            // Render Client & Concept Projects
            const isClient = project.type === "client";
            return (
              <div
                key={project.id}
                className="flex flex-col bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/50 dark:border-slate-800/80 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                {/* Mock Screenshot layout */}
                {renderCardMockImage(project)}

                {/* Card Info */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      {isClient ? (
                        <span className="inline-flex items-center gap-1 text-[9px] font-bold tracking-wider uppercase text-teal-700 bg-teal-50 dark:text-teal-300 dark:bg-teal-950/40 px-2 py-0.5 rounded border border-teal-200/50 dark:border-teal-900/40">
                          Client Case Study
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[9px] font-bold tracking-wider uppercase text-amber-700 bg-amber-50 dark:text-amber-300 dark:bg-amber-950/40 px-2 py-0.5 rounded border border-amber-200/50 dark:border-amber-900/40">
                          Concept Project
                        </span>
                      )}
                      <span className="text-xs font-sans text-slate-500 dark:text-slate-400">
                        {project.niche}
                      </span>
                    </div>

                    <h3 className="font-heading font-bold text-lg text-slate-900 dark:text-white mb-2">
                      {project.title}
                    </h3>
                    
                    <p className="font-sans text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed mb-6">
                      {isClient 
                        ? `Problem: ${(project as ClientCaseStudy).problem}`
                        : (project as ConceptProject).description
                      }
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                    <button
                      onClick={() => handleOpenDetails(project)}
                      className="inline-flex items-center text-xs font-semibold text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 cursor-pointer"
                    >
                      <FileText className="w-3.5 h-3.5 mr-1" />
                      View Case Study
                    </button>
                    <a
                      href="#contact"
                      className="text-xs font-heading font-bold text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white flex items-center gap-1"
                    >
                      Get Quote
                      <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* DETAIL MODAL INTEGRATION */}
      <Modal
        isOpen={selectedProject !== null}
        onClose={handleCloseDetails}
        title={selectedProject?.title || ""}
        subtitle={selectedProject?.category}
      >
        {selectedProject && (
          <div className="space-y-6">
            {/* Tags Row */}
            <div className="flex flex-wrap gap-2">
              {selectedProject.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-md text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Problem / Client Pain */}
            <div>
              <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white mb-1.5">
                The Problem
              </h4>
              <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedProject.problem}
              </p>
            </div>

            {/* Solution / Developer Actions */}
            <div>
              <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white mb-1.5">
                What We Did
              </h4>
              <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {selectedProject.solution}
              </p>
            </div>

            {/* Results / Outcomes */}
            <div>
              <h4 className="font-heading font-bold text-sm text-slate-900 dark:text-white mb-1.5">
                The Results
              </h4>
              
              {selectedProject.type === "client" && (
                <div className="mb-3 p-4 bg-teal-50 dark:bg-teal-950/20 border border-teal-100 dark:border-teal-900/50 rounded-xl flex items-center gap-3">
                  <TrendingUp className="w-6 h-6 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                  <div>
                    <span className="block font-heading font-extrabold text-base text-teal-800 dark:text-teal-300">
                      {(selectedProject as ClientCaseStudy).metric}
                    </span>
                    <span className="block font-sans text-[10px] text-slate-500 dark:text-teal-400/80">
                      Measured client business outcome
                    </span>
                  </div>
                </div>
              )}

              {selectedProject.type === "redesign" && (
                <ul className="space-y-2 mb-3">
                  {(selectedProject as RedesignProject).improvements.map((improvement, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                      <CheckCircle className="w-4 h-4 text-teal-600 dark:text-teal-400 mt-0.5 flex-shrink-0" />
                      <span>{improvement}</span>
                    </li>
                  ))}
                </ul>
              )}

              {selectedProject.type === "concept" && (
                <>
                  <p className="font-sans text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                    {(selectedProject as ConceptProject).result}
                  </p>
                  <div className="space-y-2">
                    <h5 className="font-heading font-bold text-xs text-slate-800 dark:text-slate-200">
                      Key Niche Features Coded:
                    </h5>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {(selectedProject as ConceptProject).features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
                          <CheckCircle className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 flex-shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>

            {/* Testimonial Quote if available */}
            {selectedProject.type === "client" && (selectedProject as ClientCaseStudy).testimonial && (
              <div className="border-t border-slate-100 dark:border-slate-800 pt-6">
                <blockquote className="relative p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/50 dark:border-slate-700/50">
                  <p className="font-sans italic text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed relative z-10">
                    &ldquo;{(selectedProject as ClientCaseStudy).testimonial?.quote}&rdquo;
                  </p>
                  <footer className="mt-4 flex items-center gap-3">
                    <div>
                      <cite className="block not-italic font-heading font-bold text-xs text-slate-900 dark:text-white">
                        {(selectedProject as ClientCaseStudy).testimonial?.author}
                      </cite>
                      <span className="block text-[10px] text-slate-400">
                        {(selectedProject as ClientCaseStudy).testimonial?.role}
                      </span>
                    </div>
                  </footer>
                </blockquote>
              </div>
            )}
          </div>
        )}
      </Modal>
    </section>
  );
}
