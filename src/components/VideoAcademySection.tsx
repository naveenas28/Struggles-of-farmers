import React from "react";
import { Play } from "lucide-react";
import { VideoTutorial } from "../types";

interface VideoAcademyProps {
  videoTutorials: VideoTutorial[];
  activeVideoUrl: string;
  setActiveVideoUrl: (url: string) => void;
}

export default function VideoAcademySection({
  videoTutorials,
  activeVideoUrl,
  setActiveVideoUrl,
}: VideoAcademyProps) {
  return (
    <div className="space-y-8 animate-fade-in text-zinc-800">
      <div className="border-b border-emerald-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-2xl">
            <Play className="w-7 h-7" />
          </div>
          <div>
            <h4 className="text-2xl font-bold font-display text-emerald-950">
              Krishi Gurukul Academy
            </h4>
            <p className="text-zinc-500 text-sm mt-1">
              Access local-language expert video lectures and tutorials designed specifically to teach zero-budget natural farming (ZBNF), soil nutrition, and subsidy claims.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* PLAYER EMBED */}
        <div className="lg:col-span-7 bg-black rounded-3xl overflow-hidden border border-zinc-200 shadow-sm relative">
          <div className="aspect-video w-full">
            <iframe
              title="Farming Tutorial Player"
              src={activeVideoUrl}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
          <div className="p-5 bg-white border-t border-zinc-100">
            <span className="text-[9px] bg-emerald-50 text-emerald-800 border border-emerald-100 px-2.5 py-0.5 rounded-full font-extrabold uppercase font-mono">
              Course Lecture Broadcast
            </span>
            <h5 className="text-base font-bold text-zinc-900 mt-2 font-display">
              Zero-Budget Natural Farming (ZBNF) Soil Biology Masterclass
            </h5>
            <p className="text-xs text-zinc-500 mt-1.5 leading-relaxed font-semibold">
              This verified lesson covers microbial slurry application (Jeevamrutha and Beejamrutha) to double crop nitrogen intake without cash loans.
            </p>
          </div>
        </div>

        {/* LIST COLUMN */}
        <div className="lg:col-span-5 space-y-3">
          <span className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">
            Select educational course:
          </span>

          <div className="space-y-3">
            {videoTutorials.map((v) => (
              <button
                key={v.id}
                onClick={() => {
                  setActiveVideoUrl(v.videoUrl);
                  alert(`Playing course lecture video: ${v.title}`);
                }}
                className={`w-full text-left p-4 rounded-3xl border transition duration-300 flex items-start gap-4 ${
                  activeVideoUrl === v.videoUrl
                    ? "bg-emerald-50/40 border-emerald-400/50 shadow-sm"
                    : "bg-white border-zinc-200/80 hover:border-emerald-200"
                }`}
              >
                <div className="p-3 bg-emerald-100 text-emerald-800 rounded-2xl shrink-0">
                  <Play className="w-5 h-5" />
                </div>
                <div className="flex-1 space-y-0.5">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="bg-emerald-50 text-emerald-800 border border-emerald-100 px-2 py-0.5 rounded-full text-[8px] font-extrabold uppercase font-mono">
                      {v.category}
                    </span>
                    <span className="text-zinc-500 font-mono font-bold font-mono">{v.duration}</span>
                  </div>
                  <h6 className="text-xs font-bold text-zinc-900 leading-snug line-clamp-2">
                    {v.title}
                  </h6>
                  <p className="text-[10px] text-zinc-500 font-medium">{v.author}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
