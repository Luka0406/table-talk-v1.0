
"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { Mic, Mic2 } from "lucide-react";

interface VoiceInputProps {
    onResult: (text: string) => void;
}

export default function VoiceInput({ onResult }: VoiceInputProps) {
    const [listening, setListening] = useState(false);

    const startListening = () => {
        const SpeechRecognition =
            (window as any).SpeechRecognition ||
            (window as any).webkitSpeechRecognition;

        if (!SpeechRecognition) {
            alert("Tvoj browser ne podržava Speech Recognition.");
            return;
        }

        const recognition = new SpeechRecognition();

        recognition.lang = "sr-RS";
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.maxAlternatives = 3;

        recognition.onstart = () => {
            setListening(true);
        };

        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;

            onResult(transcript);
        };

        recognition.onerror = (event: any) => {
            console.error("Speech recognition error:", event.error);
            setListening(false);
        };

        recognition.onend = () => {
            setListening(false);
        };

        recognition.start();
    };

    return (
        <Button
            className="h-12 w-12 shrink-0"
            aria-label="Voice input"
            onClick={startListening}
            disabled={listening}
        >
            {!listening ? <Mic className="h-5 w-5" /> : <Mic2 />}
        </Button>
    );
}
