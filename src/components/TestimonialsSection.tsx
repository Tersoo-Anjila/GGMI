import React, { useState } from 'react';
import { Testimonial } from '../types';
import { Quote, Play, Video, MessageSquare, Image as ImageIcon, Sparkles } from 'lucide-react';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ testimonials }) => {
  const [filterType, setFilterType] = useState<'all' | 'text' | 'photo' | 'video'>('all');
  const [activeVideoModal, setActiveVideoModal] = useState<Testimonial | null>(null);

  const filtered = filterType === 'all' 
    ? testimonials 
    : testimonials.filter(t => t.type === filterType);

  return (
    <section id="testimonials" className="py-12 sm:py-16 md:py-24 bg-[#F1ECE7] text-[#2D2D2D] border-b border-[#E6E2DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5 sm:space-y-3">
          <div className="inline-flex items-center gap-2 text-[#5A5A40] text-xs font-bold uppercase tracking-wider">
            <Quote className="w-3.5 h-3.5 text-[#A68B67]" />
            <span>Testimonies of Transformation</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif font-extrabold text-[#2D2D2D] text-balance">
            Lives Transformed by the Gospel
          </h2>
          <p className="text-[#6B635B] text-sm sm:text-base">
            Read and watch real stories of salvation, divine healing during medical outreach, and spiritual growth from GGMI mission fields.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar pb-1 text-xs font-bold">
          {[
            { id: 'all' as const, label: 'All Testimonies' },
            { id: 'text' as const, label: 'Text Testimonies' },
            { id: 'photo' as const, label: 'Photo Stories' },
            { id: 'video' as const, label: 'Video Testimonials' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterType(tab.id)}
              className={`min-h-[40px] px-4 py-2 rounded-xl whitespace-nowrap shrink-0 transition-all ${
                filterType === tab.id
                  ? 'bg-[#5A5A40] text-white shadow-xs'
                  : 'bg-white text-[#6B635B] border border-[#E6E2DE] hover:text-[#2D2D2D]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2 ${filtered.length >= 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2 max-w-4xl mx-auto'} gap-5 sm:gap-8`}>
          {filtered.map((t) => (
            <div
              key={t.id}
              className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E6E2DE] hover:border-[#A68B67] transition-all flex flex-col justify-between space-y-4 group shadow-xs"
            >
              <div className="space-y-3">
                {/* Photo / Video Thumbnail */}
                {t.imageUrl && (
                  <div className="aspect-[16/10] sm:aspect-auto sm:h-48 rounded-xl overflow-hidden relative mb-2 border border-[#E6E2DE] bg-[#F8F5F2]">
                    <img
                      src={t.imageUrl}
                      alt={t.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}

                {t.type === 'video' && (
                  <button
                    type="button"
                    className="w-full bg-[#F8F5F2] p-4 rounded-xl border border-[#E6E2DE] text-center space-y-2 cursor-pointer hover:border-[#A68B67] transition-colors"
                    onClick={() => setActiveVideoModal(t)}
                  >
                    <div className="w-11 h-11 rounded-full bg-[#A68B67] text-white flex items-center justify-center mx-auto shadow-xs">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                    <span className="text-xs font-bold text-[#5A5A40] block">Watch Video Testimony</span>
                  </button>
                )}

                <Quote className="w-5 h-5 sm:w-6 sm:h-6 text-[#A68B67]" />
                <p className="text-xs sm:text-sm text-[#6B635B] leading-relaxed italic">"{t.content}"</p>
              </div>

              <div className="pt-4 border-t border-[#E6E2DE] space-y-0.5">
                <h4 className="text-sm font-bold text-[#2D2D2D] font-serif">{t.name}</h4>
                <span className="text-[11px] text-[#A68B67] font-medium block">{t.roleLocation}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Video Player Modal */}
        {activeVideoModal && (
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#2D2D2D]/80 backdrop-blur-xs">
            <div className="bg-white border border-[#E6E2DE] rounded-t-2xl sm:rounded-2xl max-w-2xl w-full p-4 sm:p-5 pb-safe space-y-4 shadow-2xl">
              <div className="flex justify-between items-center gap-3 pb-3 border-b border-[#E6E2DE]">
                <h4 className="text-sm sm:text-base font-serif font-bold text-[#2D2D2D] truncate min-w-0">
                  {activeVideoModal.name} — Video Testimony
                </h4>
                <button
                  type="button"
                  onClick={() => setActiveVideoModal(null)}
                  className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-xl text-[#8C8279] hover:text-[#2D2D2D] hover:bg-[#F1ECE7] font-bold shrink-0"
                  aria-label="Close video testimony"
                >
                  ✕
                </button>
              </div>
              <div className="aspect-video w-full rounded-xl overflow-hidden bg-[#2D2D2D]">
                <iframe src={activeVideoModal.videoUrl} title="Video Testimony" className="w-full h-full" allowFullScreen />
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
