import React from "react";
import { Sprout, X, User, Volume2, Mic, Send } from "lucide-react";
import { ChatMessage } from "../types";

interface VoiceAdvisorProps {
  language: string;
  isVoiceJarOpen: boolean;
  setIsVoiceJarOpen: (open: boolean) => void;
  chatMessages: ChatMessage[];
  chatInput: string;
  setChatInput: (input: string) => void;
  isAiChatLoading: boolean;
  isVoiceActive: boolean;
  botPromptMode: "general" | "motivation";
  setBotPromptMode: (mode: "general" | "motivation") => void;
  handleSendChatMessage: (preset?: string) => void;
  toggleVoiceMode: () => void;
  speakTextInBrowser: (text: string) => void;
}

export default function VoiceAdvisorModal({
  language,
  isVoiceJarOpen,
  setIsVoiceJarOpen,
  chatMessages,
  chatInput,
  setChatInput,
  isAiChatLoading,
  isVoiceActive,
  botPromptMode,
  setBotPromptMode,
  handleSendChatMessage,
  toggleVoiceMode,
  speakTextInBrowser,
}: VoiceAdvisorProps) {
  if (!isVoiceJarOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#111311]/70 backdrop-blur-md flex items-end sm:items-center justify-center p-4">
      <div className="bg-white border border-zinc-250 rounded-3xl w-full max-w-xl relative flex flex-col max-h-[85vh] shadow-2xl overflow-hidden animate-fade-in text-zinc-800">
        
        {/* Modal Header */}
        <div className="bg-emerald-50 border-b border-emerald-100 p-5 shrink-0 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-emerald-600 text-white rounded-2xl">
              <Sprout className="w-5.5 h-5.5" />
            </div>
            <div>
              <h5 className="text-sm font-extrabold text-[#111] leading-none">
                Krishi Local-Language AI Advisor
              </h5>
              <span className="text-[10px] text-emerald-800 font-bold tracking-wider uppercase font-mono mt-1 block">
                24/7 Voice Support Node (Aadhaar & Soil verified)
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              window.speechSynthesis.cancel();
              setIsVoiceJarOpen(false);
            }}
            className="p-2 hover:bg-emerald-100/50 text-[#111] rounded-xl transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mental Health toggle */}
        <div className="bg-zinc-50 p-2.5 border-b border-zinc-200/60 flex items-center justify-center gap-3 text-xs shrink-0">
          <button
            onClick={() => setBotPromptMode("general")}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition ${
              botPromptMode === "general"
                ? "bg-emerald-600 text-white shadow-sm"
                : "bg-white text-zinc-500 border border-zinc-200/80 hover:bg-zinc-50"
            }`}
          >
            🌾 Farming Advice
          </button>
          <button
            onClick={() => setBotPromptMode("motivation")}
            className={`px-3 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-wider transition ${
              botPromptMode === "motivation"
                ? "bg-amber-600 text-white shadow-sm"
                : "bg-white text-zinc-500 border border-zinc-200/80 hover:bg-zinc-50"
            }`}
          >
            ❤️ Encouragement & Mental Peace
          </button>
        </div>

        {/* Message Thread Scroll Container */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1 min-h-[250px] max-h-[380px] bg-zinc-50/50">
          {chatMessages.map((msg, index) => (
            <div
              key={index}
              className={`flex gap-3 max-w-[85%] ${msg.role === "user" ? "ml-auto flex-row-reverse" : ""}`}
            >
              <div
                className={`p-2 rounded-xl shrink-0 ${
                  msg.role === "user" ? "bg-emerald-600 text-white" : "bg-emerald-100 text-emerald-800"
                }`}
              >
                <User className="w-4.5 h-4.5" />
              </div>
              <div
                className={`p-4 rounded-2xl text-xs space-y-2 relative border shadow-sm ${
                  msg.role === "user"
                    ? "bg-white border-zinc-200 text-zinc-900 ml-auto"
                    : "bg-emerald-50/30 border-emerald-100 text-[#111]"
                }`}
              >
                <p className="leading-relaxed whitespace-pre-wrap font-semibold font-sans">{msg.content}</p>
                <div className="flex gap-4 justify-between items-center text-[10px] text-zinc-400 mt-1 pb-1 font-mono">
                  <span>{msg.timestamp}</span>
                  {msg.role === "assistant" && (
                    <button
                      onClick={() => speakTextInBrowser(msg.content)}
                      className="text-emerald-700 hover:underline flex items-center gap-1 font-extrabold"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Audio Playback</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}

          {isAiChatLoading && (
            <div className="flex gap-2.5 items-center text-xs text-emerald-700 animate-pulse font-bold font-mono">
              <div className="w-2.5 h-2.5 rounded-full bg-emerald-600 animate-ping"></div>
              <span>Krishi specialist is formulating compost / pest support details...</span>
            </div>
          )}
        </div>

        {/* Micro stream visualizer */}
        {isVoiceActive && (
          <div className="bg-emerald-50/70 p-4 border-t border-emerald-100 text-center space-y-2 shrink-0 animate-pulse">
            <div className="flex items-center justify-center gap-1.5">
              <div className="w-2 h-7 bg-emerald-600 rounded-full animate-bounce"></div>
              <div className="w-2 h-9 bg-emerald-500 rounded-full animate-bounce delay-75"></div>
              <div className="w-2 h-11 bg-emerald-600 rounded-full animate-bounce delay-150"></div>
              <div className="w-2 h-6 bg-amber-500 rounded-full animate-bounce delay-75"></div>
            </div>
            <p className="text-[11px] font-bold text-emerald-950 font-mono">
              Capturing microphone. Speaking in {language}...
            </p>
          </div>
        )}

        {/* Suggestions */}
        <div className="bg-zinc-100/50 p-3 border-t border-zinc-200/60 flex flex-wrap gap-2 justify-center shrink-0">
          <button
            onClick={() => handleSendChatMessage("How to organically formulate Jeevamrutha manure slurry?")}
            className="text-[10px] bg-white text-zinc-700 hover:bg-zinc-100 px-3 py-1.5 rounded-full border border-zinc-250 font-semibold shadow-sm transition"
          >
            🌾 Make Organic Jeevamrutha
          </button>
          <button
            onClick={() => handleSendChatMessage("What crops are ideal to sow in monsoon wet clay?")}
            className="text-[10px] bg-white text-zinc-700 hover:bg-zinc-100 px-3 py-1.5 rounded-full border border-zinc-250 font-semibold shadow-sm transition"
          >
            ☔ Clay Monsoon Crops
          </button>
          <button
            onClick={() => handleSendChatMessage("I experienced heavy crop loss. I feel very exhausted, help me feel better.")}
            className="text-[10px] bg-amber-50 text-amber-800 hover:bg-amber-100 px-3 py-1.5 rounded-full border border-amber-200/60 font-semibold shadow-sm transition"
          >
            ❤️ Support My Spirit
          </button>
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendChatMessage();
          }}
          className="p-4 bg-white border-t border-zinc-200/60 flex gap-3 shrink-0"
        >
          <button
            type="button"
            onClick={toggleVoiceMode}
            className={`p-3 rounded-2xl border transition ${
              isVoiceActive
                ? "bg-rose-600 text-white animate-pulse border-rose-600"
                : "bg-zinc-50 hover:bg-zinc-100 text-emerald-600 border-zinc-200/80"
            }`}
          >
            <Mic className="w-5.5 h-5.5" />
          </button>

          <input
            type="text"
            placeholder="Type your agricultural problem here..."
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            className="flex-1 bg-[#fcfbf7] text-[#222] px-4 text-xs py-3 rounded-2xl border border-zinc-200 outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-600 font-bold"
          />

          <button
            type="submit"
            className="p-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl cursor-pointer transition active:scale-95"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
}
