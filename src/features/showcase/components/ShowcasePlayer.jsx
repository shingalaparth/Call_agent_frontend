import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Button } from "@/shared/ui/button";

const fmt = (s) =>
  `${Math.floor(s / 60)}:${Math.floor(s % 60)
    .toString()
    .padStart(2, "0")}`;

let activePlayer = null;

const ShowcasePlayer = ({ url, className = "" }) => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const handlePlayPause = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      activePlayer = null;
    } else {
      // stop whichever other instance is playing
      if (activePlayer && activePlayer !== audioRef.current) {
        activePlayer.pause();
        activePlayer.dispatchEvent(new Event("stoppedbyother"));
      }
      activePlayer = audioRef.current;
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) setDuration(audioRef.current.duration);
  };

  const handleEnded = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    activePlayer = null;
  };

  const handleSeek = (e) => {
    if (!audioRef.current) return;
    const newTime = parseFloat(e.target.value);
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  return (
    <div className={`flex items-center gap-2 w-full min-w-0 ${className}`}>
      {/* biome-ignore lint/a11y/useMediaCaption: transcript shown separately */}
      <audio
        ref={audioRef}
        src={url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={handleEnded}
        onPause={(e) => {
          if (e.target !== activePlayer) setIsPlaying(false);
        }}
        preload="metadata"
      />
      <Button
        type="button"
        variant="secondary"
        size="icon"
        className="h-7 w-7 shrink-0 rounded-full"
        onClick={handlePlayPause}
        disabled={!url}
        aria-label={isPlaying ? "Pause" : "Play"}
      >
        {isPlaying ? (
          <Pause className="h-3 w-3" />
        ) : (
          <Play className="h-3 w-3" />
        )}
      </Button>
      <input
        type="range"
        min={0}
        max={duration || 0}
        step="any"
        value={currentTime}
        onChange={handleSeek}
        disabled={!duration}
        aria-label="Seek"
        className="flex-1 min-w-0 w-0 h-1 cursor-pointer accent-current"
      />
      <span className="text-[10px] text-muted-foreground font-mono min-w-[32px] text-right tabular-nums">
        {fmt(duration ? duration - currentTime : 0)}
      </span>
    </div>
  );
};

export default ShowcasePlayer;
