import React, { useState } from 'react';
import { Building2, Calendar, CheckCircle2, ArrowRight } from 'lucide-react';
import { projectsData } from '../data/projectsData';

export default function ProjectsShowcase({ onRequestQuote }) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = [
    { id: 'ALL', label: 'All Projects' },
    { id: 'Government & Public Sector', label: 'หน่วยงานรัฐ & มหาชน' },
    { id: 'Manufacturing & Industrial', label: 'โรงงานอุตสาหกรรม' },
    { id: 'Hospitality & Resort', label: 'โรงแรม & รีสอร์ต' },
    { id: 'Financial & Corporate', label: 'อาคารสำนักงานใหญ่' },
  ];

  const filteredProjects = selectedCategory === 'ALL'
    ? projectsData
    : projectsData.filter(p => p.category.includes(selectedCategory) || p.category === selectedCategory);

  return (
    <section id="projects" className="bg-white py-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-hairline-soft">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-mute block mb-1">
              TRACK RECORD & REFERENCES
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-ink uppercase tracking-tight">
              DELIVERED PROJECTS
            </h2>
          </div>

          <div className="mt-4 sm:mt-0">
            <button
              onClick={onRequestQuote}
              className="nike-btn-primary text-xs tracking-wider uppercase px-6"
            >
              <span>ขอใบเสนอราคาโครงการ</span>
            </button>
          </div>
        </div>

        {/* Filter Chip Row */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`nike-filter-chip whitespace-nowrap text-xs ${
                selectedCategory === cat.id ? 'nike-filter-chip-active' : ''
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid (Nike 3-Up Flat Cards) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-soft-cloud p-6 rounded-none flex flex-col justify-between"
            >
              <div>
                {/* Year & Category Tag */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-hairline-soft text-xs text-mute font-medium">
                  <span className="flex items-center gap-1.5 text-ink font-semibold">
                    <Calendar className="w-3.5 h-3.5" />
                    {project.year}
                  </span>
                  <span className="bg-canvas px-2.5 py-1 rounded-full text-ink text-[11px]">
                    {project.category}
                  </span>
                </div>

                {/* Client & Title */}
                <div className="mb-3">
                  <p className="text-xs font-semibold text-mute uppercase tracking-wider mb-1">
                    {project.client}
                  </p>
                  <h3 className="text-base font-bold text-ink leading-snug">
                    {project.title}
                  </h3>
                </div>

                {/* Scope */}
                <p className="text-xs text-charcoal leading-relaxed mb-4">
                  {project.scope}
                </p>

                {/* Highlights */}
                <div className="space-y-1.5 bg-canvas p-3 rounded-none mb-4">
                  {project.highlights.map((hl, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-ink font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-success mt-1.5 shrink-0" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="pt-3 border-t border-hairline-soft flex flex-wrap gap-1.5">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] bg-canvas text-charcoal px-2.5 py-0.5 rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
