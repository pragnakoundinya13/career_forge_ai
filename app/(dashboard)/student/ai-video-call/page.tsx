"use client";

import { useState, useEffect } from "react";
import { AIMentorVideoCallModal } from "@/components/mentors/AIMentorVideoCallModal";
import { useRouter } from "next/navigation";
import { Sparkles, RotateCcw, Download, Clock, Video, CheckCircle2, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AIVideoCallPageRoute() {
  const router = useRouter();
  const [open, setOpen] = useState(true);
  const [savedSession, setSavedSession] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("cfa_active_video_session");
      if (stored) {
        try {
          setSavedSession(JSON.parse(stored));
        } catch {}
      }
    }
  }, [open]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex size-9 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 font-bold">
              <Video className="size-5" />
            </div>
            <h1 className="text-headline-md text-on-surface">AI Mentor Video Call Environment</h1>
          </div>
          <p className="mt-1 text-body-sm text-on-surface-variant">
            Persistent video conferencing hub with Web Speech voice recognition and one-click session rejoin.
          </p>
        </div>

        <Button onClick={() => setOpen(true)} className="bg-cyan-600 hover:bg-cyan-500 font-bold">
          <RotateCcw className="size-4" />
          Rejoin Active Session
        </Button>
      </div>

      {/* Previous Session History Card */}
      {savedSession && (
        <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/5 p-5 space-y-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2 font-bold text-cyan-400 text-body-sm">
              <CheckCircle2 className="size-4" />
              Saved Session History Available (Ref: {savedSession.id})
            </div>
            <span className="text-xs text-on-surface-variant">{savedSession.date}</span>
          </div>

          <p className="text-xs text-on-surface-variant">
            Mode: <strong>{savedSession.mode?.toUpperCase()}</strong> • Duration: {savedSession.duration} • Transcripts Recorded: {savedSession.transcripts?.length || 0}
          </p>

          <div className="flex gap-2 pt-1">
            <Button size="sm" onClick={() => setOpen(true)} className="bg-cyan-600 hover:bg-cyan-500 text-xs font-bold">
              <RotateCcw className="size-3.5" />
              Rejoin & Continue Conversation
            </Button>
          </div>
        </div>
      )}

      {/* Video Call Modal Component */}
      <AIMentorVideoCallModal
        open={open}
        onClose={() => {
          setOpen(false);
        }}
        mentorName="Dr. Aris Vance"
        mentorRole="Google Staff Engineer & AI Placement Coach"
        sessionMode="interview"
      />
    </div>
  );
}
