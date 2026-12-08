import React, { useState } from 'react';
import { OutreachReport } from '../types';
import { 
  Users, 
  Heart, 
  Stethoscope, 
  BookOpen, 
  MapPin, 
  Calendar, 
  Quote, 
  Image as ImageIcon, 
  FileText, 
  CheckCircle2, 
  Sparkles 
} from 'lucide-react';

interface OutreachReportsProps {
  reports: OutreachReport[];
}

export const OutreachReports: React.FC<OutreachReportsProps> = ({ reports }) => {
  const [selectedReport, setSelectedReport] = useState<OutreachReport | null>(reports[0] || null);

  if (reports.length === 0) return null;

  // Calculate totals
  const totalSouls = reports.reduce((acc, r) => acc + (r.soulsReached || 0), 0);
  const totalConversions = reports.reduce((acc, r) => acc + (r.conversions || 0), 0);
  const totalMedical = reports.reduce((acc, r) => acc + (r.medicalSupportProvided || 0), 0);
  const totalBibles = reports.reduce((acc, r) => acc + (r.biblesDistributed || 0), 0);

  return (
    <section id="reports" className="py-12 sm:py-16 md:py-24 bg-[#F1ECE7] text-[#2D2D2D] border-b border-[#E6E2DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5 sm:space-y-3">
          <div className="inline-flex items-center gap-2 text-[#5A5A40] text-xs font-bold uppercase tracking-wider">
            <Users className="w-3.5 h-3.5 text-[#A68B67]" />
            <span>Mission Impact &amp; Field Reports</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif font-extrabold text-[#2D2D2D] text-balance">
            Field Outreach Impact Statistics
          </h2>
          <p className="text-[#6B635B] text-sm sm:text-base">
            Detailed reports of souls won, medical surgeries executed, Bibles distributed, and rural communities transformed.
          </p>
        </div>

        {/* Impact Counter Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E6E2DE] text-center space-y-1.5 sm:space-y-2 shadow-xs">
            <div className="p-2.5 sm:p-3 rounded-xl bg-[#F1ECE7] text-[#5A5A40] border border-[#DED4C7] w-fit mx-auto">
              <Users className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="text-xl sm:text-3xl font-serif font-extrabold text-[#5A5A40] tabular-nums">
              {totalSouls.toLocaleString()}+
            </div>
            <div className="text-[10px] sm:text-xs text-[#6B635B] font-bold uppercase tracking-wider leading-snug">Souls Reached</div>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E6E2DE] text-center space-y-1.5 sm:space-y-2 shadow-xs">
            <div className="p-2.5 sm:p-3 rounded-xl bg-[#F1ECE7] text-[#5A5A40] border border-[#DED4C7] w-fit mx-auto">
              <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="text-xl sm:text-3xl font-serif font-extrabold text-[#5A5A40] tabular-nums">
              {totalConversions.toLocaleString()}+
            </div>
            <div className="text-[10px] sm:text-xs text-[#6B635B] font-bold uppercase tracking-wider leading-snug">Conversions</div>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E6E2DE] text-center space-y-1.5 sm:space-y-2 shadow-xs">
            <div className="p-2.5 sm:p-3 rounded-xl bg-[#F1ECE7] text-[#5A5A40] border border-[#DED4C7] w-fit mx-auto">
              <Stethoscope className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="text-xl sm:text-3xl font-serif font-extrabold text-[#5A5A40] tabular-nums">
              {totalMedical.toLocaleString()}+
            </div>
            <div className="text-[10px] sm:text-xs text-[#6B635B] font-bold uppercase tracking-wider leading-snug">Medical Patients</div>
          </div>

          <div className="bg-white p-4 sm:p-6 rounded-2xl border border-[#E6E2DE] text-center space-y-1.5 sm:space-y-2 shadow-xs">
            <div className="p-2.5 sm:p-3 rounded-xl bg-[#F1ECE7] text-[#5A5A40] border border-[#DED4C7] w-fit mx-auto">
              <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="text-xl sm:text-3xl font-serif font-extrabold text-[#5A5A40] tabular-nums">
              {totalBibles.toLocaleString()}+
            </div>
            <div className="text-[10px] sm:text-xs text-[#6B635B] font-bold uppercase tracking-wider leading-snug">Bibles &amp; Tracts</div>
          </div>
        </div>

        {/* Selected Detailed Report Section */}
        {selectedReport && (
          <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#E6E2DE] overflow-hidden shadow-xl">
            {/* Report Header */}
            <div className="bg-[#5A5A40] p-5 sm:p-8 text-white border-b border-[#484833]">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#F1ECE7] font-bold">
                    <span className="inline-flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#E5D4BD] shrink-0" /> {selectedReport.location}</span>
                    <span className="hidden xs:inline text-[#A68B67]">•</span>
                    <span className="inline-flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-[#E5D4BD] shrink-0" /> {selectedReport.period}</span>
                  </div>
                  <h3 className="text-xl sm:text-3xl font-serif font-bold text-white text-balance">{selectedReport.title}</h3>
                  <div className="text-xs text-[#DED4C7]">Coverage Area: <span className="font-bold text-white">{selectedReport.coverageArea}</span></div>
                </div>

                {/* Report Tabs Selector (horizontal scroll on mobile) */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5 sm:flex-wrap lg:justify-end">
                  {reports.map((rep) => (
                    <button
                      key={rep.id}
                      type="button"
                      onClick={() => setSelectedReport(rep)}
                      className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all ${
                        selectedReport.id === rep.id
                          ? 'bg-[#A68B67] text-white'
                          : 'bg-[#484833] text-[#F1ECE7] hover:bg-[#383827]'
                      }`}
                    >
                      {rep.title.split(' ')[0]} Crusade
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Report Body & Field Testimonials */}
            <div className="p-5 sm:p-8 space-y-6 sm:space-y-8">
              <div className="space-y-2.5">
                <h4 className="text-base sm:text-lg font-serif font-bold text-[#5A5A40]">Outreach Summary</h4>
                <p className="text-[#6B635B] text-sm leading-relaxed">{selectedReport.summary}</p>
              </div>

              {/* Specific Stats Row */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 bg-[#F8F5F2] p-4 rounded-2xl border border-[#E6E2DE] text-center text-xs">
                <div>
                  <span className="text-[#6B635B] block text-[11px]">Souls Reached</span>
                  <span className="text-lg font-serif font-bold text-[#2D2D2D] tabular-nums">{selectedReport.soulsReached.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[#6B635B] block text-[11px]">Conversions</span>
                  <span className="text-lg font-serif font-bold text-[#5A5A40] tabular-nums">{selectedReport.conversions.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[#6B635B] block text-[11px]">Medical Patients</span>
                  <span className="text-lg font-serif font-bold text-[#A68B67] tabular-nums">{selectedReport.medicalSupportProvided.toLocaleString()}</span>
                </div>
                <div>
                  <span className="text-[#6B635B] block text-[11px]">Water Baptisms</span>
                  <span className="text-lg font-serif font-bold text-[#5A5A40] tabular-nums">{selectedReport.baptisms.toLocaleString()}</span>
                </div>
              </div>

              {/* Field Testimonials */}
              {selectedReport.fieldTestimonials && selectedReport.fieldTestimonials.length > 0 && (
                <div className="space-y-3 sm:space-y-4">
                  <h4 className="text-xs sm:text-sm font-serif font-bold text-[#5A5A40] uppercase tracking-wider">Field Testimonials</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedReport.fieldTestimonials.map((t, i) => (
                      <div key={i} className="bg-[#F8F5F2] p-4 sm:p-5 rounded-2xl border border-[#E6E2DE] space-y-2">
                        <Quote className="w-5 h-5 text-[#A68B67]" />
                        <p className="text-xs text-[#6B635B] italic leading-relaxed">"{t.testimony}"</p>
                        <div className="text-[11px] font-bold text-[#5A5A40] pt-2 border-t border-[#E6E2DE]">
                          — {t.author}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Photo Gallery */}
              {selectedReport.galleryImages && selectedReport.galleryImages.length > 0 && (
                <div className="space-y-3 sm:space-y-4">
                  <h4 className="text-xs sm:text-sm font-serif font-bold text-[#5A5A40] uppercase tracking-wider flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-[#A68B67]" /> Field Photo Gallery
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
                    {selectedReport.galleryImages.map((imgUrl, idx) => (
                      <div key={idx} className="rounded-2xl overflow-hidden border border-[#E6E2DE] aspect-[4/3] sm:aspect-auto sm:h-48 group bg-[#F8F5F2]">
                        <img
                          src={imgUrl}
                          alt={`Field photo ${idx + 1}`}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
