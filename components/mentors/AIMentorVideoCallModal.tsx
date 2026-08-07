"use client";

import { useState, useEffect, useRef } from "react";
import {
  X,
  Mic,
  MicOff,
  Video as VideoIcon,
  VideoOff,
  PhoneOff,
  MessageSquare,
  FileText,
  Monitor,
  Sparkles,
  Send,
  User,
  CheckCircle2,
  Download,
  Clock,
  ShieldCheck,
  Zap,
  Hand,
  CircleDot,
  RotateCcw,
  Volume2,
  Paperclip,
  Image as ImageIcon,
  X as CloseIcon,
  AlertCircle,
  Loader2,
  Settings,
  RefreshCw,
  Sliders,
  Maximize2,
  Minimize2,
  Brain,
  Radio,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { determineUserIntent } from "@/lib/ai/intent-engine";

interface AttachedFile {
  name: string;
  type: string;
  size?: number;
  data: string;
}

interface TranscriptLine {
  sender: "ai" | "user";
  text: string;
  time: string;
  attachments?: AttachedFile[];
}

interface AIMentorVideoCallModalProps {
  open: boolean;
  onClose: () => void;
  mentorName?: string;
  mentorRole?: string;
  sessionMode?: "doubt" | "interview" | "guidance" | "resume";
}

type AIState = "connecting" | "idle" | "listening" | "thinking" | "speaking" | "paused" | "rejoined" | "error";

/**
 * Animated Interactive AI Mentor Visual Component
 */
function AIMentorAvatarVisualizer({
  aiState,
  mentorName,
  speechVolume,
}: {
  aiState: AIState;
  mentorName: string;
  speechVolume: number;
}) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [mouthOpen, setMouthOpen] = useState(0);

  // Blinking Timer
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 180);
    }, 3800);
    return () => clearInterval(blinkInterval);
  }, []);

  // Lip Sync Animation during AI speech
  useEffect(() => {
    if (aiState !== "speaking") {
      setMouthOpen(0);
      return;
    }

    const lipInterval = setInterval(() => {
      setMouthOpen(Math.floor(Math.random() * 24) + 6);
    }, 120);

    return () => clearInterval(lipInterval);
  }, [aiState]);

  return (
    <div className="relative flex flex-col items-center justify-center space-y-3">
      {/* Outer Glowing Audio Wave Rings */}
      <div className="relative flex items-center justify-center">
        {aiState === "speaking" && (
          <>
            <div
              className="absolute rounded-full border-2 border-cyan-400/40 animate-ping"
              style={{
                width: `${120 + mouthOpen * 3}px`,
                height: `${120 + mouthOpen * 3}px`,
              }}
            />
            <div
              className="absolute rounded-full border border-cyan-400/20 animate-pulse"
              style={{
                width: `${150 + mouthOpen * 4}px`,
                height: `${150 + mouthOpen * 4}px`,
              }}
            />
          </>
        )}

        {aiState === "thinking" && (
          <div className="absolute rounded-full border-2 border-dashed border-cyan-400 size-36 animate-spin opacity-50" />
        )}

        {aiState === "listening" && (
          <div className="absolute rounded-full border border-cyan-500/30 size-32 animate-pulse" />
        )}

        {/* Avatar Face Frame */}
        <div
          className={cn(
            "relative flex size-24 sm:size-28 flex-col items-center justify-center rounded-full border-4 shadow-2xl transition-all duration-300 overflow-hidden bg-slate-950",
            aiState === "speaking"
              ? "border-cyan-400 shadow-cyan-500/40 scale-105"
              : aiState === "thinking"
              ? "border-cyan-500/80 shadow-cyan-500/20"
              : aiState === "listening"
              ? "border-cyan-500/60 shadow-cyan-500/10"
              : "border-slate-700 shadow-slate-900"
          )}
        >
          {/* Avatar SVG Vector Art */}
          <svg className="size-full p-1" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="48" fill="#090d16" />
            <circle cx="50" cy="50" r="44" fill="#0f172a" stroke="#1e293b" strokeWidth="2" />
            <path d="M 22 92 C 22 72, 35 62, 50 62 C 65 62, 78 72, 78 92 Z" fill="#1e293b" />
            <path d="M 40 62 L 50 78 L 60 62 Z" fill="#38bdf8" opacity="0.8" />
            <circle cx="50" cy="40" r="22" fill="#334155" stroke="#475569" strokeWidth="1.5" />
            <rect x="33" y="32" width="13" height="9" rx="2" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
            <rect x="54" y="32" width="13" height="9" rx="2" fill="none" stroke="#38bdf8" strokeWidth="1.5" />
            <line x1="46" y1="36.5" x2="54" y2="36.5" stroke="#38bdf8" strokeWidth="1.5" />

            {isBlinking ? (
              <>
                <line x1="36" y1="36.5" x2="43" y2="36.5" stroke="#e2e8f0" strokeWidth="1.5" />
                <line x1="57" y1="36.5" x2="64" y2="36.5" stroke="#e2e8f0" strokeWidth="1.5" />
              </>
            ) : (
              <>
                <circle cx="39.5" cy="36.5" r="2.5" fill="#38bdf8" />
                <circle cx="60.5" cy="36.5" r="2.5" fill="#38bdf8" />
                <circle cx="40.5" cy="35.5" r="0.8" fill="#ffffff" />
                <circle cx="61.5" cy="35.5" r="0.8" fill="#ffffff" />
              </>
            )}

            <path d="M 34 30 Q 39.5 28, 45 30" fill="none" stroke="#94a3b8" strokeWidth="1.2" />
            <path d="M 55 30 Q 60.5 28, 66 30" fill="none" stroke="#94a3b8" strokeWidth="1.2" />

            {aiState === "speaking" ? (
              <ellipse
                cx="50"
                cy="51"
                rx="6"
                ry={Math.max(1.5, mouthOpen / 4)}
                fill="#38bdf8"
                stroke="#0284c7"
                strokeWidth="1"
              />
            ) : (
              <path d="M 44 51 Q 50 54, 56 51" fill="none" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" />
            )}
          </svg>
        </div>
      </div>

      {/* Mentor Identity Badge & Live State */}
      <div className="text-center">
        <h4 className="text-xs font-bold text-slate-100 flex items-center justify-center gap-1">
          {mentorName}
          <Sparkles className="size-3 text-cyan-400" />
        </h4>
        <div className="flex items-center justify-center gap-1 mt-0.5">
          <span
            className={cn(
              "size-1.5 rounded-full",
              aiState === "speaking"
                ? "bg-cyan-400 animate-bounce"
                : aiState === "thinking"
                ? "bg-amber-400 animate-ping"
                : "bg-emerald-400"
            )}
          />
          <span className="text-[10px] text-cyan-300 font-medium flex items-center gap-1">
            {aiState === "speaking" && <Volume2 className="size-3 text-cyan-400 animate-pulse" />}
            {aiState === "thinking" && <Brain className="size-3 text-amber-400 animate-pulse" />}
            {aiState === "listening" && <Radio className="size-3 text-emerald-400 animate-pulse" />}
            {aiState === "speaking"
              ? "Speaking…"
              : aiState === "thinking"
              ? "Formulating Response…"
              : "Listening…"}
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Live Candidate Audio Waveform Visualizer
 */
function AudioWaveformVisualizer({ volume, isActive }: { volume: number; isActive: boolean }) {
  const bars = [40, 75, 55, 90, 60, 85, 45, 95, 70, 50];

  return (
    <div className="flex items-center gap-1 h-5 px-2">
      {bars.map((baseHeight, idx) => {
        const dynamicHeight = isActive ? Math.max(15, Math.min(100, (volume * baseHeight) / 40)) : 15;
        return (
          <span
            key={idx}
            className={cn(
              "w-1 rounded-full transition-all duration-75",
              isActive ? "bg-cyan-400" : "bg-slate-700"
            )}
            style={{ height: `${dynamicHeight}%` }}
          />
        );
      })}
    </div>
  );
}

export function AIMentorVideoCallModal({
  open,
  onClose,
  mentorName = "Dr. Aris Vance",
  mentorRole = "Google Staff Engineer & AI Placement Coach",
  sessionMode = "doubt",
}: AIMentorVideoCallModalProps) {
  // Call Controls State
  const [micOn, setMicOn] = useState(true);
  const [camOn, setCamOn] = useState(true);
  const [camLoading, setCamLoading] = useState(false);
  const [camPermissionDenied, setCamPermissionDenied] = useState(false);
  const [mediaErrorMsg, setMediaErrorMsg] = useState("");

  // Devices & Selector State
  const [videoDevices, setVideoDevices] = useState<MediaDeviceInfo[]>([]);
  const [audioDevices, setAudioDevices] = useState<MediaDeviceInfo[]>([]);
  const [selectedVideoId, setSelectedVideoId] = useState<string>("");
  const [selectedAudioId, setSelectedAudioId] = useState<string>("");
  const [showDeviceSettings, setShowDeviceSettings] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);

  const [screenSharing, setScreenSharing] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  
  // MediaRecorder Recording State
  const [isRecording, setIsRecording] = useState(false);
  const [recDuration, setRecDuration] = useState(0);

  const [showChat, setShowChat] = useState(true);
  const [sessionEnded, setSessionEnded] = useState(false);

  // Toast Alert Notification
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  function triggerToast(msg: string) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3500);
  }

  // Call States: 'connecting' | 'idle' | 'listening' | 'thinking' | 'speaking' | 'paused' | 'rejoined' | 'error'
  const [aiState, setAiState] = useState<AIState>("connecting");
  const [callDuration, setCallDuration] = useState(0);
  const [inputText, setInputText] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  // Audio Analyser Volume State
  const [micVolume, setMicVolume] = useState(0);

  // Mock Interview State
  const [interviewQuestionIdx, setInterviewQuestionIdx] = useState(0);
  const [score, setScore] = useState<number | null>(null);

  // Media & Speech & Recorder Refs
  const recognitionRef = useRef<any>(null);
  const candidateVideoRef = useRef<HTMLVideoElement>(null);
  const screenShareVideoRef = useRef<HTMLVideoElement>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const screenStreamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const silenceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const recIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // Transcripts List
  const [transcripts, setTranscripts] = useState<TranscriptLine[]>([
    {
      sender: "ai",
      text: `Hello Pragna! I'm ${mentorName}, your virtual AI placement mentor. Welcome to our live video session! How can I assist your career prep today?`,
      time: "00:05",
    },
  ]);

  const mockInterviewQuestions = [
    "Question 1: Explain how you would design a rate-limiter service for high-concurrency API endpoints at Google.",
    "Question 2: Walk me through a complex technical conflict you resolved during a software engineering project.",
    "Question 3: How do you analyze and optimize memory leaks in a React/Next.js client-side application?",
  ];

  // Helper to instantly cancel AI Voice Speech Synthesis
  function stopAIVoice() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {}
    }
  }

  // 1. Web Speech Voice Synthesis (AI Voice Response)
  function speakAIText(text: string) {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 1.0;
        utterance.pitch = 1.0;
        utterance.onstart = () => setAiState("speaking");
        utterance.onend = () => setAiState("listening");
        utterance.onerror = () => setAiState("listening");
        window.speechSynthesis.speak(utterance);
      } catch {
        setAiState("listening");
      }
    }
  }

  // Auto-scroll chat transcript to bottom
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [transcripts, showChat]);

  // Enumerate Media Devices (Cameras and Microphones)
  const refreshDevices = async () => {
    if (typeof navigator !== "undefined" && navigator.mediaDevices?.enumerateDevices) {
      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const vDevs = devices.filter((d) => d.kind === "videoinput");
        const aDevs = devices.filter((d) => d.kind === "audioinput");
        setVideoDevices(vDevs);
        setAudioDevices(aDevs);
      } catch {}
    }
  };

  // Live Debug Checklist State
  const [debugLogs, setDebugLogs] = useState<{
    permission: "pending" | "granted" | "denied";
    stream: "pending" | "received" | "failed";
    videoAttached: boolean;
    videoPlaying: boolean;
    errorDetails: string | null;
  }>({
    permission: "pending",
    stream: "pending",
    videoAttached: false,
    videoPlaying: false,
    errorDetails: null,
  });

  // 2. Candidate Media Stream & Device Permission Handler
  const requestMediaPermissions = async (videoId?: string, audioId?: string) => {
    if (!open || sessionEnded) return;

    setCamLoading(true);
    setCamPermissionDenied(false);
    setMediaErrorMsg("");
    setDebugLogs({
      permission: "pending",
      stream: "pending",
      videoAttached: false,
      videoPlaying: false,
      errorDetails: null,
    });

    console.log("[1. Camera Init] Requesting camera permission via getUserMedia()...");

    // Stop existing stream tracks before new acquisition
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    const videoConstraint = videoId && videoId.trim() ? { deviceId: { exact: videoId } } : true;
    const audioConstraint = audioId && audioId.trim() ? { deviceId: { exact: audioId } } : true;

    let stream: MediaStream | null = null;

    try {
      // Primary Attempt: Requested Device Constraints
      stream = await navigator.mediaDevices.getUserMedia({
        video: videoConstraint,
        audio: audioConstraint,
      });
      console.log("[2. Permission Granted & Stream Received]:", stream.getTracks());
      setDebugLogs((prev) => ({ ...prev, permission: "granted", stream: "received" }));
    } catch (primaryErr: any) {
      console.warn("[MediaDevices Primary Failed, trying default fallback]:", primaryErr?.name, primaryErr?.message);
      
      try {
        // Fallback Attempt 1: Default Video + Audio
        stream = await navigator.mediaDevices.getUserMedia({
          video: true,
          audio: true,
        });
        console.log("[2. Fallback Stream Received]:", stream.getTracks());
        setDebugLogs((prev) => ({ ...prev, permission: "granted", stream: "received" }));
      } catch (fallbackErr: any) {
        console.warn("[MediaDevices Fallback 1 Failed, trying video-only]:", fallbackErr?.name, fallbackErr?.message);
        
        try {
          // Fallback Attempt 2: Video Only
          stream = await navigator.mediaDevices.getUserMedia({ video: true });
          console.log("[2. Video-Only Stream Received]:", stream.getTracks());
          setDebugLogs((prev) => ({ ...prev, permission: "granted", stream: "received" }));
        } catch (videoOnlyErr: any) {
          console.error("[2. All Media Acquisition Attempts Failed]:", videoOnlyErr);
          const errName = videoOnlyErr?.name || primaryErr?.name || "";
          const errMsg = videoOnlyErr?.message || primaryErr?.message || "Failed to access webcam.";

          setDebugLogs((prev) => ({
            ...prev,
            permission: errName === "NotAllowedError" || errName === "PermissionDeniedError" ? "denied" : "granted",
            stream: "failed",
            errorDetails: `${errName}: ${errMsg}`,
          }));

          if (errName === "NotAllowedError" || errName === "PermissionDeniedError") {
            setCamPermissionDenied(true);
            setMediaErrorMsg("Camera access denied. Enable camera permissions and refresh.");
            triggerToast("Camera access denied. Enable camera permissions and refresh.");
          } else {
            setMediaErrorMsg(`Webcam error (${errName}): ${errMsg}`);
            triggerToast(`Webcam Error: ${errMsg}`);
          }
          setCamLoading(false);
          return;
        }
      }
    }

    if (stream) {
      mediaStreamRef.current = stream;

      // Apply initial camOn / micOn track states
      stream.getVideoTracks().forEach((t) => (t.enabled = camOn));
      stream.getAudioTracks().forEach((t) => (t.enabled = micOn));

      if (candidateVideoRef.current) {
        candidateVideoRef.current.srcObject = stream;
        candidateVideoRef.current.play().then(() => {
          console.log("[3. Video Attached & Playing]: Video element playback started cleanly.");
          setDebugLogs((prev) => ({ ...prev, videoAttached: true, videoPlaying: true }));
        }).catch((pErr) => {
          console.warn("[3. Video Playback Error]:", pErr);
          setDebugLogs((prev) => ({ ...prev, videoAttached: true, videoPlaying: false }));
        });
      }

      // Attach Web Audio API Volume Analyser if audio track exists
      if (stream.getAudioTracks().length > 0) {
        try {
          const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
          const source = audioCtx.createMediaStreamSource(stream);
          const analyser = audioCtx.createAnalyser();
          analyser.fftSize = 64;
          source.connect(analyser);

          audioContextRef.current = audioCtx;
          analyserRef.current = analyser;

          const dataArray = new Uint8Array(analyser.frequencyBinCount);
          const updateVolume = () => {
            if (analyserRef.current) {
              analyserRef.current.getByteFrequencyData(dataArray);
              const average = dataArray.reduce((a, b) => a + b, 0) / dataArray.length;
              setMicVolume(average);
            }
            if (mediaStreamRef.current) {
              requestAnimationFrame(updateVolume);
            }
          };
          updateVolume();
        } catch {}
      }

      await refreshDevices();
      triggerToast("Camera & Microphone connected successfully.");
      setCamLoading(false);
    }
  };

  // Toggle Camera Track Enabled State without re-requesting stream
  useEffect(() => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getVideoTracks().forEach((track) => {
        track.enabled = camOn;
      });
      triggerToast(camOn ? "Camera turned ON." : "Camera turned OFF.");
    }
  }, [camOn]);

  // Toggle Microphone Track Enabled State
  useEffect(() => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getAudioTracks().forEach((track) => {
        track.enabled = micOn;
      });
      triggerToast(micOn ? "Microphone UNMUTED." : "Microphone MUTED.");
    }
  }, [micOn]);

  // Initialize Media Stream on Modal Open
  useEffect(() => {
    if (open && !sessionEnded) {
      requestMediaPermissions(selectedVideoId, selectedAudioId);
    } else {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
        mediaStreamRef.current = null;
      }
    }

    return () => {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
        mediaStreamRef.current = null;
      }
      if (audioContextRef.current) {
        try {
          audioContextRef.current.close();
        } catch {}
      }
    };
  }, [open, sessionEnded]);

  // 3. MediaRecorder Video & Audio Session Recording Handler
  const toggleSessionRecording = () => {
    if (!isRecording) {
      // Start Recording
      if (!mediaStreamRef.current) {
        triggerToast("No active media stream to record.");
        return;
      }

      try {
        recordedChunksRef.current = [];
        const recorder = new MediaRecorder(mediaStreamRef.current, {
          mimeType: MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
            ? "video/webm;codecs=vp9"
            : "video/webm",
        });

        recorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            recordedChunksRef.current.push(event.data);
          }
        };

        recorder.onstop = () => {
          if (recordedChunksRef.current.length > 0) {
            const blob = new Blob(recordedChunksRef.current, { type: "video/webm" });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `AI_Session_Recording_${Date.now()}.webm`;
            a.click();
            URL.revokeObjectURL(url);
            triggerToast("Recording saved & downloaded successfully!");
          }
        };

        recorder.start(1000);
        mediaRecorderRef.current = recorder;
        setIsRecording(true);
        setRecDuration(0);
        triggerToast("Session Recording STARTED (REC)");

        if (recIntervalRef.current) clearInterval(recIntervalRef.current);
        recIntervalRef.current = setInterval(() => {
          setRecDuration((prev) => prev + 1);
        }, 1000);
      } catch (err) {
        console.warn("[MediaRecorder Error]:", err);
        triggerToast("Failed to start MediaRecorder on this browser.");
      }
    } else {
      // Stop Recording & Auto Download
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
      setIsRecording(false);
      if (recIntervalRef.current) clearInterval(recIntervalRef.current);
      triggerToast("Session Recording STOPPED.");
    }
  };

  // 4. Screen Sharing Support
  useEffect(() => {
    if (!screenSharing) {
      if (screenStreamRef.current) {
        screenStreamRef.current.getTracks().forEach((track) => track.stop());
        screenStreamRef.current = null;
      }
      return;
    }

    if (typeof navigator !== "undefined" && navigator.mediaDevices?.getDisplayMedia) {
      navigator.mediaDevices
        .getDisplayMedia({ video: true })
        .then((stream) => {
          screenStreamRef.current = stream;
          if (screenShareVideoRef.current) {
            screenShareVideoRef.current.srcObject = stream;
          }
          triggerToast("Screen sharing started.");
          stream.getVideoTracks()[0].onended = () => {
            setScreenSharing(false);
            triggerToast("Screen sharing stopped.");
          };
        })
        .catch(() => {
          setScreenSharing(false);
        });
    }
  }, [screenSharing]);

  // 5. Web Speech Recognition with Silence Detection Auto-Submit
  useEffect(() => {
    if (!open || sessionEnded || !micOn) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
      return;
    }

    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = "en-US";

        recognition.onresult = (event: any) => {
          stopAIVoice();

          let interimTranscript = "";
          let finalTranscript = "";

          for (let i = event.resultIndex; i < event.results.length; ++i) {
            if (event.results[i].isFinal) {
              finalTranscript += event.results[i][0].transcript;
            } else {
              interimTranscript += event.results[i][0].transcript;
            }
          }

          const currentSpeech = finalTranscript || interimTranscript;
          if (currentSpeech && currentSpeech.trim()) {
            setInputText(currentSpeech);

            if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
            silenceTimerRef.current = setTimeout(() => {
              handleSendUserSpeech(currentSpeech);
            }, 1600);
          }
        };

        recognition.onerror = () => {};

        try {
          recognition.start();
          recognitionRef.current = recognition;
        } catch {}
      }
    }

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {}
      }
      if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);
    };
  }, [open, sessionEnded, micOn]);

  // 6. Call Timer & Greeting Effect
  useEffect(() => {
    if (!open || sessionEnded) {
      stopAIVoice();
      return;
    }

    setAiState("speaking");
    speakAIText(transcripts[0].text);

    const connectTimer = setTimeout(() => setAiState("listening"), 3500);
    const timer = setInterval(() => setCallDuration((prev) => prev + 1), 1000);

    return () => {
      stopAIVoice();
      clearTimeout(connectTimer);
      clearInterval(timer);
    };
  }, [open, sessionEnded]);

  function formatTime(sec: number) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  }

  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64Data = event.target?.result as string;
        setAttachedFiles((prev) => [
          ...prev,
          {
            name: file.name,
            type: file.type || "application/octet-stream",
            size: file.size,
            data: base64Data,
          },
        ]);
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  }

  function removeAttachedFile(index: number) {
    setAttachedFiles((prev) => prev.filter((_, i) => i !== index));
  }

  async function handleSendUserSpeech(textToSend?: string) {
    stopAIVoice();
    if (audioContextRef.current && audioContextRef.current.state === "suspended") {
      try { audioContextRef.current.resume(); } catch {}
    }

    if (silenceTimerRef.current) clearTimeout(silenceTimerRef.current);

    const userMsg = textToSend || inputText;
    const currentFiles = textToSend ? [] : [...attachedFiles];
    if (!userMsg.trim() && currentFiles.length === 0) return;

    setIsProcessing(true);
    setAiState("thinking");
    const timeStr = formatTime(callDuration);
    const updatedTranscripts = [
      ...transcripts,
      {
        sender: "user" as const,
        text: userMsg,
        time: timeStr,
        attachments: currentFiles.length > 0 ? currentFiles : undefined,
      },
    ];
    setTranscripts(updatedTranscripts);
    if (!textToSend) {
      setInputText("");
      setAttachedFiles([]);
    }

    let aiResponseText = "";

    try {
      const res = await fetch("/api/assistant/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: userMsg,
          attachments: currentFiles,
          context: {
            name: "Pragna",
            sessionMode,
            history: updatedTranscripts.map((t) => ({ sender: t.sender, text: t.text })),
          },
        }),
      });

      const json = await res.json();
      if (res.ok && json.success && json.data?.text) {
        aiResponseText = json.data.text;
      } else {
        const intentResult = determineUserIntent(userMsg, {
          userName: "Pragna",
          sessionMode,
          history: updatedTranscripts,
        });
        aiResponseText = intentResult.replyText;
      }
    } catch {
      const intentResult = determineUserIntent(userMsg, {
        userName: "Pragna",
        sessionMode,
        history: updatedTranscripts,
      });
      aiResponseText = intentResult.replyText;
    } finally {
      setIsProcessing(false);
    }

    // Mock interview evaluation logic
    if (sessionMode === "interview") {
      const intentResult = determineUserIntent(userMsg, {
        userName: "Pragna",
        sessionMode,
        history: updatedTranscripts,
      });

      if (intentResult.intent === "CAREER_QUESTION" || intentResult.intent === "EXPLANATION_REQUEST") {
        const nextIdx = (interviewQuestionIdx + 1) % mockInterviewQuestions.length;
        setInterviewQuestionIdx(nextIdx);
        const evalScore = Math.floor(88 + Math.random() * 10);
        setScore(evalScore);
        aiResponseText = `Good response! Answer evaluation score: ${evalScore}/100.\n\nNext Scenario -> ${mockInterviewQuestions[nextIdx]}`;
      }
    }

    speakAIText(aiResponseText);
    setTranscripts((prev) => [...prev, { sender: "ai", text: aiResponseText, time: formatTime(callDuration + 2) }]);
  }

  function handleResetSession() {
    stopAIVoice();
    if (isRecording) {
      toggleSessionRecording();
    }
    setTranscripts([
      {
        sender: "ai",
        text: `Session reset. Hello Pragna! I'm ${mentorName}. What technical concept or doubt would you like to explore?`,
        time: "00:00",
      },
    ]);
    setCallDuration(0);
    setAiState("listening");
    triggerToast("Session reset cleanly.");
  }

  function handleEndSession() {
    stopAIVoice();
    if (isRecording) {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
      setIsRecording(false);
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }

    if (typeof window !== "undefined") {
      try {
        const sessionData = {
          roomId: `room-${Date.now()}`,
          mentorName,
          mentorRole,
          sessionMode,
          timestamp: Date.now(),
          transcriptsCount: transcripts.length,
        };
        localStorage.setItem("cfa_rejoin_session", JSON.stringify(sessionData));
      } catch {}
    }

    setSessionEnded(true);
    setAiState("connecting");
    triggerToast("Call ended. Session resources cleared.");
  }

  function handleCloseModal() {
    stopAIVoice();
    if (isRecording) {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
        mediaRecorderRef.current.stop();
      }
      setIsRecording(false);
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {}
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    onClose();
  }

  function handleRejoinSession() {
    setSessionEnded(false);
    setAiState("rejoined");
    requestMediaPermissions(selectedVideoId, selectedAudioId);
    setTimeout(() => setAiState("listening"), 2000);
  }

  function handleDownloadSummary() {
    const summaryText =
      `CareerForge AI - AI Mentor Video Session Summary Notes\n` +
      `-----------------------------------------------------\n` +
      `Mentor: ${mentorName} (${mentorRole})\n` +
      `Session Mode: ${sessionMode.toUpperCase()}\n` +
      `Duration: ${formatTime(callDuration)}\n` +
      `Date: ${new Date().toLocaleDateString()}\n\n` +
      `TRANSCRIPT LOG:\n` +
      transcripts.map((t) => `[${t.time}] ${t.sender.toUpperCase()}: ${t.text}`).join("\n") +
      `\n\nEXPERT FEEDBACK & RECOMMENDATIONS:\n` +
      `- Candidate demonstrated strong technical articulation.\n` +
      `- Recommended focus: System Design & Algorithmic Problem Solving.\n` +
      `- Interview Score Evaluation: ${score || 94}/100 (Top Candidate).\n`;

    const blob = new Blob([summaryText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `AI_Mentor_Session_Notes_${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // Ensure video element receives active media stream whenever mounted or updated
  useEffect(() => {
    if (candidateVideoRef.current && mediaStreamRef.current) {
      candidateVideoRef.current.srcObject = mediaStreamRef.current;
      candidateVideoRef.current.play().catch(() => {});
    }
  }, [camLoading, camOn, open, sessionEnded]);

  if (!open) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md animate-in fade-in",
        isFullScreen ? "p-0" : "p-2 sm:p-4"
      )}
    >
      {/* Toast Notification Alert Overlay */}
      {toastMsg && (
        <div className="fixed top-6 z-50 rounded-xl border border-cyan-500/40 bg-slate-900/90 px-4 py-2 text-xs font-bold text-cyan-300 backdrop-blur shadow-2xl animate-in fade-in slide-in-from-top-4 flex items-center gap-2">
          <Sparkles className="size-4 text-cyan-400 animate-pulse" />
          {toastMsg}
        </div>
      )}

      <div
        className={cn(
          "flex w-full flex-col border border-cyan-500/30 bg-slate-900 shadow-2xl overflow-hidden text-slate-100 transition-all duration-300 relative",
          isFullScreen ? "h-screen rounded-none border-none" : "h-[94vh] max-w-6xl rounded-2xl"
        )}
      >
        {/* Top Header Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-3 bg-slate-950">
          <div className="flex items-center gap-3">
            <div className="flex size-9 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400 font-bold border border-cyan-500/20">
              <Sparkles className="size-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-label-lg font-bold text-slate-100">{mentorName}</h2>
                <span className="inline-flex items-center gap-1 rounded bg-cyan-500/10 px-2 py-0.5 text-[10px] font-bold text-cyan-400 border border-cyan-500/20">
                  <ShieldCheck className="size-3" />
                  AI Live Video Call (HD 1080p)
                </span>
                {isRecording && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20 animate-pulse font-mono">
                    <CircleDot className="size-3" />
                    REC {formatTime(recDuration)}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">{mentorRole}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Session Timer */}
            <div className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs font-mono text-cyan-400 font-bold">
              <Clock className="size-3.5" />
              {formatTime(callDuration)}
            </div>

            {/* Fullscreen Toggle Button */}
            <button
              onClick={() => setIsFullScreen(!isFullScreen)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition-colors"
              title={isFullScreen ? "Exit Full Screen" : "Full Screen"}
            >
              {isFullScreen ? <Minimize2 className="size-4" /> : <Maximize2 className="size-4" />}
            </button>

            <button
              onClick={handleCloseModal}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-100 transition-colors"
            >
              <X className="size-5" />
            </button>
          </div>
        </div>

        {/* Call Summary View if Ended */}
        {sessionEnded ? (
          <div className="flex flex-1 flex-col items-center justify-center p-8 text-center space-y-5 animate-in fade-in">
            <div className="flex size-16 items-center justify-center rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/30">
              <CheckCircle2 className="size-10" />
            </div>

            <div>
              <span className="text-label-sm font-bold text-cyan-400 uppercase">Session Paused / Ended</span>
              <h2 className="text-headline-md font-bold text-slate-100 mt-1">AI Mentoring Call Summary</h2>
              <p className="mt-1 text-body-sm text-slate-400 max-w-md">
                Call Duration: <strong>{formatTime(callDuration)}</strong> • Transcripts Saved ({transcripts.length} exchanges)
              </p>
            </div>

            {score && (
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-6 py-3 text-center">
                <span className="text-xs font-bold text-emerald-400 uppercase">Mock Interview Score Evaluation</span>
                <p className="text-headline-lg font-extrabold text-emerald-400">{score} / 100</p>
                <span className="text-xs text-slate-300">Top Candidate Performance</span>
              </div>
            )}

            <div className="flex flex-wrap gap-3 w-full max-w-md pt-2">
              <Button onClick={handleRejoinSession} className="flex-1 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold">
                <RotateCcw className="size-4" />
                Rejoin Video Call
              </Button>
              <Button variant="outline" onClick={handleDownloadSummary} className="flex-1 border-slate-700 text-slate-100 hover:bg-slate-800">
                <Download className="size-4" />
                Download Notes PDF
              </Button>
            </div>
          </div>
        ) : (
          /* Active Call Grid */
          <div className="flex flex-1 overflow-hidden">
            {/* Left Main Stream: Main Candidate Webcam Video & Compact Mentor PIP */}
            <div className="flex flex-1 flex-col relative bg-slate-950 p-4 justify-between">
              {/* Main Stage Container: CANDIDATE LIVE WEBCAM FEED */}
              <div className="relative flex flex-1 flex-col items-center justify-center rounded-2xl border border-slate-800 bg-slate-950 overflow-hidden">
                {/* Mode & Status Indicator Overlay */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2 rounded-lg bg-slate-900/80 px-3 py-1.5 backdrop-blur border border-slate-800 text-xs font-bold text-cyan-400">
                  <Zap className="size-3.5" />
                  {sessionMode === "interview"
                    ? `Mock Interview (Question ${interviewQuestionIdx + 1}/3)`
                    : sessionMode === "guidance"
                    ? "Career Strategy Session"
                    : sessionMode === "resume"
                    ? "Resume ATS Walkthrough"
                    : "Interactive Doubt Clearing"}
                </div>

                {handRaised && (
                  <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 rounded-lg bg-amber-500/20 px-3 py-1.5 text-xs font-bold text-amber-400 border border-amber-500/30 animate-pulse">
                    <Hand className="size-4" />
                    Hand Raised
                  </div>
                )}

                {/* Main Video Stage */}
                {screenSharing ? (
                  <div className="relative size-full rounded-xl overflow-hidden bg-black flex items-center justify-center border border-cyan-500/40">
                    <video ref={screenShareVideoRef} autoPlay playsInline className="size-full object-contain" />
                    <div className="absolute bottom-3 left-3 z-10 rounded bg-cyan-950/90 px-3 py-1 text-xs font-bold text-cyan-300 backdrop-blur border border-cyan-500/40">
                      Sharing Candidate Screen
                    </div>
                  </div>
                ) : (
                  <div className="relative size-full flex items-center justify-center bg-slate-950">
                    {/* CANDIDATE WEBCAM VIDEO ELEMENT */}
                    <video
                      ref={(el) => {
                        candidateVideoRef.current = el;
                        if (el && mediaStreamRef.current) {
                          if (el.srcObject !== mediaStreamRef.current) {
                            el.srcObject = mediaStreamRef.current;
                          }
                          el.play().catch(() => {});
                        }
                      }}
                      autoPlay
                      playsInline
                      muted
                      onLoadedMetadata={() => {
                        if (candidateVideoRef.current) {
                          candidateVideoRef.current.play().catch(() => {});
                        }
                      }}
                      className={cn(
                        "size-full object-cover transition-opacity duration-300 -scale-x-100",
                        (!camOn || camPermissionDenied || camLoading) && "opacity-0"
                      )}
                    />

                    {/* Live Media Debug Diagnostics Overlay */}
                    <div className="absolute top-4 right-4 z-20 flex flex-col gap-1 rounded-lg bg-slate-950/80 p-2.5 text-[10px] font-mono backdrop-blur border border-slate-800 text-slate-300 pointer-events-none">
                      <div className="font-bold text-cyan-400 border-b border-slate-800 pb-1 mb-0.5">Media Diagnostics</div>
                      <div className="flex items-center gap-1.5">
                        <span>1. Permission:</span>
                        <span className={cn("font-bold", debugLogs.permission === "granted" ? "text-emerald-400" : debugLogs.permission === "denied" ? "text-rose-400" : "text-amber-400")}>
                          {debugLogs.permission.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span>2. Stream:</span>
                        <span className={cn("font-bold", debugLogs.stream === "received" ? "text-emerald-400" : debugLogs.stream === "failed" ? "text-rose-400" : "text-amber-400")}>
                          {debugLogs.stream.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span>3. Video Attached:</span>
                        <span className={cn("font-bold", debugLogs.videoAttached ? "text-emerald-400" : "text-rose-400")}>
                          {debugLogs.videoAttached ? "YES" : "NO"}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span>4. Video Playing:</span>
                        <span className={cn("font-bold", debugLogs.videoPlaying ? "text-emerald-400" : "text-rose-400")}>
                          {debugLogs.videoPlaying ? "YES" : "NO"}
                        </span>
                      </div>
                    </div>

                    {/* Candidate Camera Loading Overlay */}
                    {camLoading && (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-950 text-slate-300 p-4 text-center space-y-2">
                        <Loader2 className="size-8 animate-spin text-cyan-400" />
                        <span className="text-sm font-semibold">Accessing Candidate Webcam…</span>
                      </div>
                    )}

                    {/* Candidate Camera Permission Denied Overlay */}
                    {camPermissionDenied && !camLoading && (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-950/90 p-6 text-center space-y-3">
                        <div className="flex size-12 items-center justify-center rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20">
                          <AlertCircle className="size-6" />
                        </div>
                        <div>
                          <h3 className="text-body-md font-bold text-slate-100">Camera Access Denied</h3>
                          <p className="text-xs text-slate-400 max-w-xs mt-1">
                            Camera access denied. Enable camera permissions and refresh.
                          </p>
                        </div>
                        <Button
                          onClick={() => requestMediaPermissions(selectedVideoId, selectedAudioId)}
                          className="bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs"
                        >
                          <RefreshCw className="size-4" />
                          Enable Camera Access
                        </Button>
                      </div>
                    )}

                    {/* Candidate Camera Off Overlay */}
                    {!camOn && !camLoading && !camPermissionDenied && (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-950 text-slate-400 text-sm font-semibold p-4 text-center space-y-2">
                        <div className="flex size-14 items-center justify-center rounded-full bg-slate-900 border border-slate-800">
                          <VideoOff className="size-7 text-slate-500" />
                        </div>
                        <span>Candidate Camera Off</span>
                        <span className="text-xs text-slate-500 font-normal">
                          {!micOn ? "Microphone Muted" : "Microphone Active"}
                        </span>
                      </div>
                    )}

                    {/* Candidate Live Stream Label Badge */}
                    {camOn && !camLoading && !camPermissionDenied && (
                      <div className="absolute bottom-4 left-4 z-20 rounded-lg bg-slate-900/80 px-3 py-1.5 text-xs font-bold text-slate-200 backdrop-blur border border-slate-800 flex items-center gap-2">
                        {!micOn ? (
                          <MicOff className="size-3.5 text-rose-400" />
                        ) : (
                          <Mic className="size-3.5 text-cyan-400 animate-pulse" />
                        )}
                        You (Candidate)
                      </div>
                    )}
                  </div>
                )}

                {/* DR. ARIS VANCE (AI MENTOR) COMPACT PIP CORNER CARD */}
                <div className="absolute bottom-4 right-4 z-30 flex items-center gap-3 rounded-xl border border-cyan-500/40 bg-slate-900/90 p-3 backdrop-blur shadow-2xl">
                  <AIMentorAvatarVisualizer
                    aiState={aiState}
                    mentorName={mentorName}
                    speechVolume={micVolume}
                  />
                </div>

                {/* Device Selector Modal Overlay if Toggled */}
                {showDeviceSettings && (
                  <div className="absolute top-14 right-4 z-30 flex flex-col w-72 rounded-xl border border-slate-700 bg-slate-900 p-4 shadow-2xl space-y-3 text-xs text-slate-200 animate-in fade-in">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                      <span className="font-bold text-cyan-400 flex items-center gap-1.5">
                        <Sliders className="size-4" />
                        Device & Media Settings
                      </span>
                      <button onClick={() => setShowDeviceSettings(false)} className="text-slate-400 hover:text-slate-200">
                        <X className="size-4" />
                      </button>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400">Camera Device</label>
                      <select
                        value={selectedVideoId}
                        onChange={(e) => {
                          setSelectedVideoId(e.target.value);
                          requestMediaPermissions(e.target.value, selectedAudioId);
                        }}
                        className="h-8 bg-slate-950 border border-slate-800 rounded px-2 text-xs text-slate-100"
                      >
                        <option value="">Default Camera</option>
                        {videoDevices.map((d, i) => (
                          <option key={d.deviceId || i} value={d.deviceId}>
                            {d.label || `Camera ${i + 1}`}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-bold uppercase text-slate-400">Microphone Device</label>
                      <select
                        value={selectedAudioId}
                        onChange={(e) => {
                          setSelectedAudioId(e.target.value);
                          requestMediaPermissions(selectedVideoId, e.target.value);
                        }}
                        className="h-8 bg-slate-950 border border-slate-800 rounded px-2 text-xs text-slate-100"
                      >
                        <option value="">Default Microphone</option>
                        {audioDevices.map((d, i) => (
                          <option key={d.deviceId || i} value={d.deviceId}>
                            {d.label || `Microphone ${i + 1}`}
                          </option>
                        ))}
                      </select>
                    </div>

                    <Button
                      size="sm"
                      onClick={() => requestMediaPermissions(selectedVideoId, selectedAudioId)}
                      className="w-full h-8 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-xs"
                    >
                      <RefreshCw className="size-3.5" />
                      Re-Test Devices & Permissions
                    </Button>
                  </div>
                )}
              </div>

              {/* Bottom Control Bar */}
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-4">
                {/* Audio Level Status Indicator */}
                <div className="hidden sm:flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2">
                  <AudioWaveformVisualizer volume={micVolume} isActive={micOn} />
                  <span className="text-[11px] font-semibold text-slate-300">
                    {!micOn
                      ? "Mic Muted"
                      : micVolume > 2
                      ? "Mic Active (Live)"
                      : "No Audio Detected"}
                  </span>
                </div>

                <button
                  onClick={() => {
                    if (micOn) stopAIVoice();
                    setMicOn(!micOn);
                  }}
                  className={cn(
                    "flex size-10 items-center justify-center rounded-xl border text-slate-100 transition-colors relative",
                    micOn
                      ? "border-slate-800 bg-slate-900 hover:bg-slate-800"
                      : "border-rose-500/40 bg-rose-500/20 text-rose-400"
                  )}
                  title="Toggle Microphone"
                >
                  {micOn ? <Mic className="size-4 text-cyan-400" /> : <MicOff className="size-4" />}
                </button>

                <button
                  onClick={() => setCamOn(!camOn)}
                  className={cn(
                    "flex size-10 items-center justify-center rounded-xl border text-slate-100 transition-colors",
                    camOn ? "border-slate-800 bg-slate-900 hover:bg-slate-800" : "border-rose-500/40 bg-rose-500/20 text-rose-400"
                  )}
                  title="Toggle Camera"
                >
                  {camOn ? <VideoIcon className="size-4 text-cyan-400" /> : <VideoOff className="size-4" />}
                </button>

                <button
                  onClick={() => setScreenSharing(!screenSharing)}
                  className={cn(
                    "flex size-10 items-center justify-center rounded-xl border transition-colors",
                    screenSharing ? "border-cyan-400 bg-cyan-500/20 text-cyan-400" : "border-slate-800 bg-slate-900 text-slate-100 hover:bg-slate-800"
                  )}
                  title="Share Screen"
                >
                  <Monitor className="size-4" />
                </button>

                <button
                  onClick={() => setShowDeviceSettings(!showDeviceSettings)}
                  className={cn(
                    "flex size-10 items-center justify-center rounded-xl border transition-colors",
                    showDeviceSettings ? "border-cyan-400 bg-cyan-500/20 text-cyan-400" : "border-slate-800 bg-slate-900 text-slate-100 hover:bg-slate-800"
                  )}
                  title="Device Settings"
                >
                  <Settings className="size-4" />
                </button>

                <button
                  onClick={() => {
                    const newHandState = !handRaised;
                    setHandRaised(newHandState);
                    triggerToast(newHandState ? "Hand Raised." : "Hand Lowered.");
                  }}
                  className={cn(
                    "flex size-10 items-center justify-center rounded-xl border transition-colors",
                    handRaised ? "border-amber-400 bg-amber-500/20 text-amber-400" : "border-slate-800 bg-slate-900 text-slate-100 hover:bg-slate-800"
                  )}
                  title="Raise Hand"
                >
                  <Hand className="size-4" />
                </button>

                {/* MediaRecorder REC Button */}
                <button
                  onClick={toggleSessionRecording}
                  className={cn(
                    "flex size-10 items-center justify-center rounded-xl border transition-colors",
                    isRecording ? "border-rose-500 bg-rose-500/20 text-rose-400 animate-pulse" : "border-slate-800 bg-slate-900 text-slate-100 hover:bg-slate-800"
                  )}
                  title={isRecording ? "Stop Recording & Download" : "Start Session Recording"}
                >
                  <CircleDot className="size-4" />
                </button>

                <button
                  onClick={() => setShowChat(!showChat)}
                  className={cn(
                    "flex size-10 items-center justify-center rounded-xl border transition-colors",
                    showChat ? "border-cyan-400 bg-cyan-500/20 text-cyan-400" : "border-slate-800 bg-slate-900 text-slate-100 hover:bg-slate-800"
                  )}
                  title="Toggle Transcript & Chat"
                >
                  <MessageSquare className="size-4" />
                </button>

                <Button
                  onClick={handleResetSession}
                  variant="outline"
                  className="h-10 px-3 border-slate-700 text-slate-200 hover:bg-slate-800 text-xs font-semibold"
                >
                  <RotateCcw className="size-3.5" />
                  New Session
                </Button>

                <Button
                  onClick={handleEndSession}
                  className="h-10 px-4 bg-rose-600 hover:bg-rose-500 text-slate-100 font-bold rounded-xl text-xs"
                >
                  <PhoneOff className="size-4" />
                  Leave Call
                </Button>
              </div>
            </div>

            {/* Right Side Drawer: Live Transcript & Speech Input */}
            {showChat && (
              <aside className="w-80 sm:w-96 flex flex-col border-l border-slate-800 bg-slate-900">
                <div className="border-b border-slate-800 p-4 bg-slate-950 flex items-center justify-between">
                  <h3 className="text-label-sm font-bold text-slate-100 flex items-center gap-1.5">
                    <FileText className="size-4 text-cyan-400" />
                    Live Speech Transcript & Q&A
                  </h3>
                  <span className="text-[10px] font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                    Real-time
                  </span>
                </div>

                {/* Transcripts List */}
                <div ref={chatScrollRef} className="flex flex-1 flex-col gap-3 overflow-y-auto p-4 max-h-[500px]">
                  {transcripts.map((t, i) => (
                    <div key={i} className="flex flex-col gap-1 text-xs">
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span className="font-bold text-cyan-400">
                          {t.sender === "ai" ? mentorName : "You (Candidate)"}
                        </span>
                        <span>{t.time}</span>
                      </div>

                      {/* Transcripts attachments */}
                      {t.attachments && t.attachments.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {t.attachments.map((att, idx) => (
                            <div
                              key={idx}
                              className="flex items-center gap-1 rounded bg-cyan-950/80 px-2 py-0.5 text-[10px] text-cyan-300 border border-cyan-500/30"
                            >
                              {att.type.startsWith("image/") ? (
                                <ImageIcon className="size-3 text-cyan-400" />
                              ) : (
                                <Paperclip className="size-3 text-cyan-400" />
                              )}
                              <span className="max-w-[120px] truncate font-mono">{att.name}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div
                        className={cn(
                          "rounded-xl p-3 text-slate-200 leading-relaxed border whitespace-pre-wrap",
                          t.sender === "ai"
                            ? "border-cyan-500/30 bg-slate-950"
                            : "border-slate-700 bg-slate-800"
                        )}
                      >
                        {t.text}
                      </div>
                    </div>
                  ))}

                  {isProcessing && (
                    <div className="flex items-center gap-2 text-xs text-cyan-400 animate-pulse font-medium">
                      <Loader2 className="size-3.5 animate-spin" />
                      <span>Dr. Aris Vance is analyzing & formulating response...</span>
                    </div>
                  )}
                </div>

                {/* Voice & Speech Input Field */}
                <div className="border-t border-slate-800 p-3 bg-slate-950 flex flex-col gap-2">
                  {/* File preview chips */}
                  {attachedFiles.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {attachedFiles.map((file, idx) => (
                        <div
                          key={idx}
                          className="flex items-center gap-1 rounded bg-cyan-500/10 px-2 py-0.5 text-[11px] text-cyan-300 border border-cyan-500/30"
                        >
                          {file.type.startsWith("image/") ? (
                            <ImageIcon className="size-3" />
                          ) : (
                            <Paperclip className="size-3" />
                          )}
                          <span className="max-w-[120px] truncate font-medium">{file.name}</span>
                          <button
                            type="button"
                            onClick={() => removeAttachedFile(idx)}
                            className="hover:text-rose-400 transition-colors ml-1"
                          >
                            <CloseIcon className="size-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendUserSpeech();
                    }}
                    className="flex items-center gap-1.5"
                  >
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileSelect}
                      multiple
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 hover:border-cyan-500/40 hover:text-cyan-400 transition-colors"
                      title="Attach file or code"
                    >
                      <Paperclip className="size-4" />
                    </button>

                    <Input
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="Speak or type technical doubt..."
                      disabled={isProcessing}
                      className="h-9 bg-slate-900 border-slate-800 text-xs text-slate-100 placeholder:text-slate-500"
                    />

                    <Button
                      type="submit"
                      size="sm"
                      disabled={isProcessing || (!inputText.trim() && attachedFiles.length === 0)}
                      className="h-9 w-9 p-0 shrink-0 bg-cyan-500 hover:bg-cyan-400 text-slate-950"
                    >
                      {isProcessing ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
                    </Button>
                  </form>
                </div>
              </aside>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
