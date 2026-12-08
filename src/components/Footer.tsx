import React from 'react';
import { GGMILogo } from './GGMILogo';
import { PhoneCall, Mail, MapPin, Heart, ShieldCheck } from 'lucide-react';

interface FooterProps {
  onOpenAdminModal: () => void;
  onOpenDonationModal: () => void;
  onOpenMemberModal: () => void;
  onOpenConferenceModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenAdminModal,
  onOpenDonationModal,
  onOpenMemberModal,
  onOpenConferenceModal,
}) => {
  return (
    <footer className="bg-[#2D2D2D] text-[#F1ECE7] pt-12 sm:pt-16 pb-8 border-t border-[#484833]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Col 1: Brand & Identity (Left 4 Cols) */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-4">
            <GGMILogo size="md" variant="light" />
            <p className="text-xs text-[#DED4C7] leading-relaxed font-sans">
              Global Gospel Missions Initiative (GGMI) is an interdenominational missionary ministry dedicated to total world evangelization, publishing gospel literature in Tiv &amp; English, rural medical relief, and training laborers for the end-time harvest.
            </p>
            <div className="pt-1 text-xs italic text-[#E5D4BD] font-serif">
              "Go into all the world and preach the gospel to every creature." — Mark 16:15
            </div>
          </div>

          {/* Col 2: Quick Links (2 Cols) */}
          <div className="lg:col-span-2 space-y-2.5 text-xs">
            <h4 className="font-serif font-bold text-white text-sm">Quick Links</h4>
            <ul className="space-y-1">
              <li><a href="#about" className="inline-flex items-center min-h-[36px] hover:text-[#E5D4BD] transition-colors">About GGMI</a></li>
              <li><a href="#devotionals" className="inline-flex items-center min-h-[36px] hover:text-[#E5D4BD] transition-colors">Daily Devotionals</a></li>
              <li><a href="#repository" className="inline-flex items-center min-h-[36px] hover:text-[#E5D4BD] transition-colors">Gospel Materials Repository</a></li>
              <li><a href="#reports" className="inline-flex items-center min-h-[36px] hover:text-[#E5D4BD] transition-colors">Outreach Field Reports</a></li>
              <li><a href="#leadership" className="inline-flex items-center min-h-[36px] hover:text-[#E5D4BD] transition-colors">Trustees &amp; Leadership</a></li>
              <li><a href="#events" className="inline-flex items-center min-h-[36px] hover:text-[#E5D4BD] transition-colors">Virtual Events &amp; Streams</a></li>
            </ul>
          </div>

          {/* Col 3: Quick Portals (3 Cols) */}
          <div className="lg:col-span-3 space-y-2.5 text-xs">
            <h4 className="font-serif font-bold text-white text-sm">Portals &amp; Actions</h4>
            <ul className="space-y-1">
              <li>
                <button type="button" onClick={onOpenMemberModal} className="min-h-[36px] text-[#E5D4BD] hover:underline font-bold inline-flex items-center gap-1 text-left">
                  • Membership Registration
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenConferenceModal} className="min-h-[36px] text-[#E5D4BD] hover:underline font-bold inline-flex items-center gap-1 text-left">
                  • Annual Conference Registration
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenDonationModal} className="min-h-[36px] text-[#E5D4BD] hover:underline font-bold inline-flex items-center gap-1 text-left">
                  • Partner &amp; Donate to GGMI
                </button>
              </li>
              <li>
                <button type="button" onClick={onOpenAdminModal} className="min-h-[36px] text-[#DED4C7] hover:underline font-bold inline-flex items-center gap-1 text-left">
                  • Admin &amp; Content Portal Login
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Social Media & Contact (3 Cols) */}
          <div className="sm:col-span-2 lg:col-span-3 space-y-3 text-xs">
            <h4 className="font-serif font-bold text-white text-sm">Connect &amp; Social Media</h4>
            <div className="space-y-1 text-[#F1ECE7]">
              <a href="tel:+2348066246499" className="inline-flex items-center gap-2 min-h-[36px] hover:text-[#E5D4BD] tabular-nums">
                <PhoneCall className="w-3.5 h-3.5 text-[#A68B67] shrink-0" /> +234 806 624 6499
              </a>
              <br />
              <a href="tel:+2348060899922" className="inline-flex items-center gap-2 min-h-[36px] hover:text-[#E5D4BD] tabular-nums">
                <PhoneCall className="w-3.5 h-3.5 text-[#A68B67] shrink-0" /> +234 806 089 9922
              </a>
              <a href="mailto:globalgospelmissionsinitiative@gmail.com" className="flex items-center gap-2 min-h-[36px] hover:text-[#E5D4BD] break-all pt-0.5">
                <Mail className="w-3.5 h-3.5 text-[#A68B67] shrink-0" /> globalgospelmissionsinitiative@gmail.com
              </a>
            </div>

            {/* Social Media Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-2">
              <a
                href="https://facebook.com/GGMI.Missions"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center min-h-[40px] px-3 py-2 rounded-xl bg-[#383827] hover:bg-[#A68B67] hover:text-white text-[#F1ECE7] border border-[#484833] transition-all font-bold text-xs"
                title="GGMI Facebook Page"
              >
                Facebook
              </a>
              <a
                href="https://www.youtube.com/@globalgospelmission1"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center min-h-[40px] px-3 py-2 rounded-xl bg-[#383827] hover:bg-[#A68B67] hover:text-white text-[#F1ECE7] border border-[#484833] transition-all font-bold text-xs"
                title="GGMI YouTube Channel (@globalgospelmission1)"
              >
                YouTube
              </a>
              <a
                href="https://instagram.com/GGMI_Missions"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center min-h-[40px] px-3 py-2 rounded-xl bg-[#383827] hover:bg-[#A68B67] hover:text-white text-[#F1ECE7] border border-[#484833] transition-all font-bold text-xs"
                title="GGMI Instagram"
              >
                Instagram
              </a>
              <a
                href="https://wa.me/2348066246499"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center min-h-[40px] px-3 py-2 rounded-xl bg-[#5A5A40] hover:bg-[#484833] text-white border border-[#484833] transition-all font-bold text-xs"
                title="GGMI WhatsApp Hotline"
              >
                WhatsApp
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 sm:pt-8 border-t border-[#383827] flex flex-col sm:flex-row items-center justify-between text-center sm:text-left text-xs text-[#DED4C7]/75 gap-3">
          <div>
            © {new Date().getFullYear()} Global Gospel Missions Initiative (GGMI). All Rights Reserved.
          </div>
          <div className="flex items-center gap-4">
            <button type="button" onClick={onOpenAdminModal} className="hover:text-[#E5D4BD] inline-flex items-center gap-1.5 min-h-[36px]">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" /> Staff Admin Portal
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
