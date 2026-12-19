"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "./ui/button";
import { Mic, Mic2 } from "lucide-react";

interface VoiceInputProps {
  onResult: (text: string) => void;
}

export default function VoiceInput({ onResult }: VoiceInputProps) {
  const [listening, setListening] = useState(false);
  const cancel = useRef<(() => void) | null>(null);
  useEffect(() => () => cancel.current?.(), []);

  const startListening = () => {
    if (cancel.current) return;
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Tvoj browser ne podržava Speech Recognition.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "sr-RS";
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;

    let stopTimer: ReturnType<typeof setTimeout>;
    const stopAfter = (ms: number) => {
      clearTimeout(stopTimer);
      stopTimer = setTimeout(() => recognition.stop(), ms);
    };
    recognition.onaudiostart = () => {
      setListening(true);
      stopAfter(10000);
    };

    recognition.onresult = (event: {
      results: ArrayLike<{ 0: { transcript: string } }>;
    }) => {
      const transcript = Array.from(event.results, (result) =>
        result[0].transcript.trim(),
      ).join(" ").trim();
      if (transcript) onResult(transcript);
      stopAfter(1800);
    };

    recognition.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      setListening(false);
    };

    recognition.onend = () => {
      clearTimeout(stopTimer);
      cancel.current = null;
      setListening(false);
    };

    recognition.start();
    cancel.current = () => {
      clearTimeout(stopTimer);
      recognition.onresult = recognition.onaudiostart = null;
      recognition.onend = recognition.onerror = null;
      recognition.abort();
    };
  };

  return (
    <Button
      className="h-12 w-12 shrink-0"
      aria-label="Voice input"
      onClick={startListening}
      disabled={listening}
    >
      {!listening ? <Mic className="h-5 w-5" /> : <Mic2 className="animate-pulse text-red-400" />}
    </Button>
  );
}
