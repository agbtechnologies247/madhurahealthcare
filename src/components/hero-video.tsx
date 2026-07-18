"use client";

import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";

export function HeroVideo() {
  const [isMuted, setIsMuted] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);

  // We start muted to ensure autoplay works on all modern browsers
  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  return (
    <>
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        src="https://www.w3schools.com/html/mov_bbb.mp4"
      />
      <Button 
        onClick={toggleMute} 
        variant="secondary"
        size="sm"
        className="absolute bottom-4 right-4 z-50 bg-white/20 hover:bg-white/40 backdrop-blur-md text-white border-none rounded-full px-4"
      >
        {isMuted ? "🔇 Unmute Audio" : "🔊 Mute Audio"}
      </Button>
    </>
  );
}
