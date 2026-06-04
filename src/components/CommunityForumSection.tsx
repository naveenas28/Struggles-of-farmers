import React from "react";
import { Users, ThumbsUp } from "lucide-react";
import { CommunityThread } from "../types";

interface CommunityProps {
  language: string;
  communityThreads: CommunityThread[];
  newThreadContent: {
    title: string;
    content: string;
    category: "Organic Farming" | "Pest Alert" | "Market Help" | "Subsidies";
  };
  setNewThreadContent: React.Dispatch<React.SetStateAction<{
    title: string;
    content: string;
    category: "Organic Farming" | "Pest Alert" | "Market Help" | "Subsidies";
  }>>;
  threadReplyContent: Record<string, string>;
  setThreadReplyContent: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  handleCreateThread: (e: React.FormEvent) => void;
  incrementUpvotes: (threadId: string) => void;
  handleAddReply: (threadId: string) => void;
}

export default function CommunityForumSection({
  language,
  communityThreads,
  newThreadContent,
  setNewThreadContent,
  threadReplyContent,
  setThreadReplyContent,
  handleCreateThread,
  incrementUpvotes,
  handleAddReply,
}: CommunityProps) {
  return (
    <div className="space-y-8 animate-fade-in text-zinc-800">
      <div className="border-b border-emerald-100 pb-5">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-emerald-100 text-emerald-800 rounded-2xl">
            <Users className="w-7 h-7" />
          </div>
          <div>
            <h4 className="text-2xl font-bold font-display text-emerald-950">
              Kisan Sangathan Forums
            </h4>
            <p className="text-zinc-500 text-sm mt-1">
              Share organic composting guidelines, discuss disease thresholds, and get answers directly from authorized agronomists.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* POST FORM */}
        <div className="lg:col-span-4 bg-emerald-50/20 border border-emerald-100/60 p-5 rounded-3xl space-y-4">
          <h5 className="text-xs font-bold text-emerald-950 uppercase tracking-widest font-mono">
            Ask the Sangathan:
          </h5>

          <form onSubmit={handleCreateThread} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-700 block uppercase tracking-wide">
                Topic Title:
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Tomato Leaf leaf curl help"
                value={newThreadContent.title}
                onChange={(e) =>
                  setNewThreadContent((p) => ({ ...p, title: e.target.value }))
                }
                className="w-full bg-white border border-zinc-200 text-zinc-900 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-700 block uppercase tracking-wide">
                Topic Category:
              </label>
              <select
                value={newThreadContent.category}
                onChange={(e) =>
                  setNewThreadContent((p) => ({
                    ...p,
                    category: e.target.value as any,
                  }))
                }
                className="w-full bg-white border border-zinc-200 text-zinc-800 rounded-xl px-3 py-2.5 text-xs outline-none focus:border-emerald-600"
              >
                <option value="Organic Farming">Organic Farming Formulas</option>
                <option value="Pest Alert">Urgent Pest Alerts</option>
                <option value="Market Help">Bulk Market Access</option>
                <option value="Subsidies">Subsidy Guidelines</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-zinc-700 block uppercase tracking-wide">
                Describe Details:
              </label>
              <textarea
                required
                rows={4}
                placeholder="Describe your soil, composting ratio, and water rotation intervals..."
                value={newThreadContent.content}
                onChange={(e) =>
                  setNewThreadContent((p) => ({ ...p, content: e.target.value }))
                }
                className="w-full bg-white border border-zinc-200 text-zinc-900 rounded-xl px-3.5 py-2.5 text-xs outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-500/10"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-3 rounded-xl cursor-pointer transition"
            >
              Post Question to Community
            </button>
          </form>
        </div>

        {/* FEED LIST */}
        <div className="lg:col-span-8 space-y-5">
          <span className="block text-xs font-bold text-zinc-400 uppercase tracking-wider font-mono">
            Active discussion feed:
          </span>

          <div className="space-y-4">
            {communityThreads.map((thread) => (
              <div
                key={thread.id}
                className="p-5 bg-white border border-zinc-200 rounded-3xl space-y-4 shadow-sm"
              >
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[9px] bg-emerald-50 text-emerald-800 border border-emerald-100 font-extrabold px-2.5 py-0.5 rounded-full font-mono">
                        {thread.category}
                      </span>
                      <span className="text-xs text-zinc-400 font-medium">
                        By {thread.author} • {thread.timestamp}
                      </span>
                    </div>
                    <h6 className="text-base font-extrabold text-zinc-900 mt-2 leading-snug">
                      {thread.title}
                    </h6>
                    <p className="text-xs text-zinc-650 mt-1 pb-3 border-b border-zinc-100 leading-relaxed font-medium">
                      {thread.content}
                    </p>
                  </div>

                  {/* VOTE BUTTON */}
                  <button
                    onClick={() => incrementUpvotes(thread.id)}
                    className="flex flex-col items-center gap-1 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 text-emerald-800 rounded-2xl cursor-pointer transition min-w-[44px]"
                  >
                    <ThumbsUp className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-xs font-mono font-bold">{thread.votes}</span>
                  </button>
                </div>

                {/* replies list */}
                {thread.replies.length > 0 && (
                  <div className="space-y-3 pl-4 border-l-2 border-emerald-500/30">
                    {thread.replies.map((rep, r_idx) => (
                      <div
                        key={r_idx}
                        className="p-3 bg-neutral-50 rounded-2xl text-xs space-y-1 border border-zinc-100"
                      >
                        <div className="flex justify-between items-center">
                          <span
                            className={`font-semibold text-[11px] ${
                              rep.role === "Expert Scientist"
                                ? "text-emerald-700 font-bold"
                                : "text-amber-700 font-bold"
                            }`}
                          >
                            {rep.author} ({rep.role})
                          </span>
                          <span className="text-zinc-400 text-[10px] font-mono">{rep.timestamp}</span>
                        </div>
                        <p className="text-zinc-600 leading-relaxed font-sans">{rep.content}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* ADD REPLY FORM SLICE */}
                <div className="flex gap-2.5 pt-1.5">
                  <input
                    type="text"
                    placeholder="Contribute agronomy response or remedy guidance..."
                    value={threadReplyContent[thread.id] || ""}
                    onChange={(e) =>
                      setThreadReplyContent((prev) => ({
                        ...prev,
                        [thread.id]: e.target.value,
                      }))
                    }
                    className="flex-1 bg-white border border-zinc-200 text-xs rounded-xl px-4 py-2.5 text-zinc-900 outline-none focus:border-emerald-500 font-medium"
                  />
                  <button
                    onClick={() => handleAddReply(thread.id)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl block transition cursor-pointer"
                  >
                    Reply
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
