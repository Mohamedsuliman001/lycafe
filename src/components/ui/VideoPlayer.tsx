import React, { useState } from 'react';
import { Play, Pause, Maximize, Volume2, Info, FileVideo, Youtube } from 'lucide-react';
import { cn } from '../../lib/utils';

interface VideoPlayerProps {
  src: string;
  type?: 'local' | 'youtube';
  poster?: string;
  className?: string;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  format?: 'mp4' | 'webm';
}

export default function VideoPlayer({ 
  src, 
  type = 'local', 
  poster, 
  className,
  autoPlay = false,
  muted = false,
  loop = false,
  format = 'mp4'
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) videoRef.current.pause();
      else videoRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const FormatBadge = () => (
    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-2 text-[10px] text-white font-black uppercase tracking-widest z-20">
      {type === 'youtube' ? <Youtube className="w-3 h-3 text-red-500" /> : <FileVideo className="w-3 h-3 text-[#d4af37]" />}
      <span>{type === 'youtube' ? 'YouTube' : format}</span>
    </div>
  );

  if (type === 'youtube') {
    return (
      <div className={cn("relative aspect-video rounded-3xl overflow-hidden border border-white/10", className)}>
        <FormatBadge />
        <iframe
          src={`https://www.youtube.com/embed/${src}?autoplay=${autoPlay ? 1 : 0}&mute=${muted ? 1 : 0}&loop=${loop ? 1 : 0}`}
          className="w-full h-full border-none"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    );
  }

  return (
    <div className={cn("relative group aspect-video rounded-3xl overflow-hidden border border-white/10 bg-black", className)}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        playsInline
        className="w-full h-full object-cover"
      >
        {format === 'webm' && <source src={src} type="video/webm" />}
        {format === 'mp4' && <source src={src} type="video/mp4" />}
      </video>

      <FormatBadge />

      {/* Custom Controls Overlay */}
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
        <button 
          onClick={(e) => {
            e.preventDefault();
            togglePlay();
          }}
          className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white pointer-events-auto transform transition-transform group-hover:scale-110 active:scale-90"
        >
          {isPlaying ? <Pause className="w-8 h-8 fill-white" /> : <Play className="w-8 h-8 fill-white ml-2" />}
        </button>
      </div>
    </div>
  );
}
