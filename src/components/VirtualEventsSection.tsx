import React, { useState, useEffect } from 'react';
import { EventItem } from '../types';
import { 
  Video, 
  Calendar, 
  Clock, 
  MapPin, 
  ExternalLink, 
  Sparkles, 
  Tv, 
  CheckCircle2, 
  Users 
} from 'lucide-react';

interface VirtualEventsSectionProps {
  events: EventItem[];
  zoomLink: string;
  teamsLink: string;
  youtubeLive: string;
  facebookLive: string;
  onOpenConferenceModal: () => void;
}

export const VirtualEventsSection: React.FC<VirtualEventsSectionProps> = ({
  events,
  zoomLink,
  teamsLink,
  youtubeLive,
  facebookLive,
  onOpenConferenceModal,
}) => {
  const [activeStreamTab, setActiveStreamTab] = useState<'YouTube' | 'Facebook'>('YouTube');

  // Next upcoming event
  const upcomingEvent = events[0];

  // Countdown timer calculation
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    if (!upcomingEvent?.date) return;

    const targetDate = new Date(upcomingEvent.date).getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        setTimeLeft({ days, hours, minutes, seconds });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [upcomingEvent]);

  return (
    <section id="events" className="py-12 sm:py-16 md:py-24 bg-[#F8F5F2] text-[#2D2D2D] border-b border-[#E6E2DE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5 sm:space-y-3">
          <div className="inline-flex items-center gap-2 text-[#5A5A40] text-xs font-bold uppercase tracking-wider">
            <Video className="w-3.5 h-3.5 text-[#A68B67]" />
            <span>Virtual Events &amp; Live Broadcasts</span>
          </div>
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-serif font-extrabold text-[#2D2D2D] text-balance">
            Connect Live with GGMI
          </h2>
          <p className="text-[#6B635B] text-sm sm:text-base">
            Participate in live streams, virtual prayer vigils, and upcoming global conferences via Zoom, Microsoft Teams, YouTube, and Facebook.
          </p>
        </div>

        {/* Live Stream & Quick Virtual Meeting Buttons */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          
          {/* Virtual Links & Countdown Card (Left 5 Cols) */}
          <div className="lg:col-span-5 space-y-5 sm:space-y-6">
            
            {/* Live Countdown Timer */}
            {upcomingEvent && (
              <div className="bg-[#5A5A40] text-white p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-[#484833] shadow-xl space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#484833]">
                  <span className="text-xs font-bold uppercase text-[#F1ECE7] flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#E5D4BD] shrink-0" /> Upcoming Event
                  </span>
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#A68B67] text-white whitespace-nowrap">
                    COUNTDOWN
                  </span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-serif font-bold text-white leading-snug">{upcomingEvent.title}</h3>
                  <p className="text-xs text-[#F1ECE7] mt-1">Theme: "{upcomingEvent.theme}"</p>
                </div>

                {/* Countdown Grid */}
                <div className="grid grid-cols-4 gap-1.5 sm:gap-2 text-center py-1 sm:py-2">
                  <div className="bg-[#484833] p-2 sm:p-2.5 rounded-xl border border-[#383827]">
                    <div className="text-lg xs:text-xl sm:text-2xl font-serif font-extrabold text-[#E5D4BD] tabular-nums">{timeLeft.days}</div>
                    <div className="text-[9px] sm:text-[10px] text-[#DED4C7] font-bold uppercase">Days</div>
                  </div>
                  <div className="bg-[#484833] p-2 sm:p-2.5 rounded-xl border border-[#383827]">
                    <div className="text-lg xs:text-xl sm:text-2xl font-serif font-extrabold text-[#E5D4BD] tabular-nums">{timeLeft.hours}</div>
                    <div className="text-[9px] sm:text-[10px] text-[#DED4C7] font-bold uppercase">Hours</div>
                  </div>
                  <div className="bg-[#484833] p-2 sm:p-2.5 rounded-xl border border-[#383827]">
                    <div className="text-lg xs:text-xl sm:text-2xl font-serif font-extrabold text-[#E5D4BD] tabular-nums">{timeLeft.minutes}</div>
                    <div className="text-[9px] sm:text-[10px] text-[#DED4C7] font-bold uppercase">Mins</div>
                  </div>
                  <div className="bg-[#484833] p-2 sm:p-2.5 rounded-xl border border-[#383827]">
                    <div className="text-lg xs:text-xl sm:text-2xl font-serif font-extrabold text-[#E5D4BD] tabular-nums">{timeLeft.seconds}</div>
                    <div className="text-[9px] sm:text-[10px] text-[#DED4C7] font-bold uppercase">Secs</div>
                  </div>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={onOpenConferenceModal}
                    className="w-full min-h-[44px] py-3 px-4 rounded-xl bg-[#A68B67] hover:bg-[#8E7657] text-white font-bold text-xs shadow-md transition-all"
                  >
                    Register for This Conference Now
                  </button>
                </div>
              </div>
            )}

            {/* Quick Virtual Meeting Buttons */}
            <div className="bg-white p-5 sm:p-6 rounded-2xl border border-[#E6E2DE] shadow-xs space-y-3.5 sm:space-y-4">
              <h4 className="text-sm font-serif font-bold text-[#5A5A40] uppercase tracking-wider">
                Virtual Event Links
              </h4>
              <p className="text-xs text-[#6B635B]">
                Join our ongoing virtual prayer vigils and Bible study meetings directly:
              </p>

              <div className="space-y-2.5 sm:space-y-3">
                {/* Zoom Button */}
                <a
                  href={zoomLink}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full min-h-[46px] p-3.5 rounded-xl bg-[#F8F5F2] hover:bg-[#F1ECE7] text-[#5A5A40] border border-[#E6E2DE] font-bold text-xs flex items-center justify-between gap-2 transition-all"
                >
                  <span className="flex items-center gap-2 min-w-0 truncate">
                    <Video className="w-4 h-4 text-[#A68B67] shrink-0" /> Join Zoom Meeting
                  </span>
                  <ExternalLink className="w-4 h-4 text-[#8C8279] shrink-0" />
                </a>

                {/* Teams Button */}
                <a
                  href={teamsLink}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full min-h-[46px] p-3.5 rounded-xl bg-[#F8F5F2] hover:bg-[#F1ECE7] text-[#5A5A40] border border-[#E6E2DE] font-bold text-xs flex items-center justify-between gap-2 transition-all"
                >
                  <span className="flex items-center gap-2 min-w-0 truncate">
                    <Users className="w-4 h-4 text-[#A68B67] shrink-0" /> Join Microsoft Teams
                  </span>
                  <ExternalLink className="w-4 h-4 text-[#8C8279] shrink-0" />
                </a>
              </div>
            </div>

          </div>

          {/* Embedded Live Stream Player (Right 7 Cols) */}
          <div className="lg:col-span-7 bg-white p-4 sm:p-6 rounded-2xl border border-[#E6E2DE] shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <Tv className="w-5 h-5 text-[#A68B67] shrink-0" />
                <h4 className="text-base font-serif font-bold text-[#2D2D2D] truncate">Live Broadcast Player</h4>
              </div>

              {/* Toggle YouTube vs Facebook */}
              <div className="grid grid-cols-2 sm:flex items-center gap-1.5 sm:gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setActiveStreamTab('YouTube')}
                  className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    activeStreamTab === 'YouTube'
                      ? 'bg-[#5A5A40] text-white'
                      : 'bg-[#F1ECE7] text-[#6B635B] hover:text-[#2D2D2D]'
                  }`}
                >
                  YouTube Live
                </button>
                <button
                  type="button"
                  onClick={() => setActiveStreamTab('Facebook')}
                  className={`min-h-[40px] px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    activeStreamTab === 'Facebook'
                      ? 'bg-[#5A5A40] text-white'
                      : 'bg-[#F1ECE7] text-[#6B635B] hover:text-[#2D2D2D]'
                  }`}
                >
                  Facebook Live
                </button>
              </div>
            </div>

            {/* Embedded Player Frame */}
            <div className="relative w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden bg-[#2D2D2D] border border-[#E6E2DE] flex items-center justify-center">
              {activeStreamTab === 'YouTube' ? (
                <iframe
                  src={youtubeLive}
                  title="GGMI YouTube Live Stream"
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <iframe
                  src={facebookLive}
                  title="GGMI Facebook Live Stream"
                  className="w-full h-full"
                  allowFullScreen
                />
              )}
            </div>

            <div className="flex flex-col xs:flex-row xs:items-center justify-between gap-2 text-xs text-[#6B635B] pt-1">
              <span className="flex items-center gap-1.5 font-medium">
                Official GGMI Broadcast Stream
              </span>
              <a
                href={activeStreamTab === 'YouTube' ? "https://www.youtube.com/@globalgospelmission1" : "https://facebook.com/GGMI.Missions"}
                target="_blank"
                rel="noreferrer"
                className="text-[#5A5A40] font-bold hover:underline inline-flex items-center gap-1 min-h-[36px] whitespace-nowrap"
              >
                Watch on {activeStreamTab} <ExternalLink className="w-3.5 h-3.5 text-[#A68B67] shrink-0" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
