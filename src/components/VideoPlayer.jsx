import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import "./VideoPlayer.css";

const SPEEDS = [0.5, 1, 1.25, 1.5, 2];

const mime = (u) => (u.endsWith(".webm") ? "video/webm" : u.endsWith(".mp4") ? "video/mp4" : undefined);

const formatTime = (s = 0) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

const Svg = ({ children, size = 24, fill = "none" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const Skip10 = ({ forward }) => (
  <Svg size={24}>
    <path d={forward ? "M20 12a8 8 0 1 1-2.5-5.8M20 4v4h-4" : "M4 12a8 8 0 1 0 2.5-5.8M4 4v4h4"} />
    <text x="12" y="15.5" fontSize="7" textAnchor="middle" fill="currentColor" stroke="none" fontWeight="700">10</text>
  </Svg>
);

export default function VideoPlayer({
  src, // one URL or an array of fallbacks (first playable wins)
  captions,
  title = "The Hidden Prince",
  subtitle = "Episode 0 / 45",
  liked = false,
  saved = false,
  onToggleLike,
  onToggleSave,
  onShare,
}) {
  const containerRef = useRef(null);
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speedIdx, setSpeedIdx] = useState(1);
  const [fullscreen, setFullscreen] = useState(false);
  const [failed, setFailed] = useState(false);
  const [cc, setCc] = useState(false);
  const sources = [].concat(src).filter(Boolean);

  useEffect(() => {
    const onChange = () => setFullscreen(document.fullscreenElement === containerRef.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (v.paused) v.play()?.catch(() => {});
    else v.pause();
  };

  const skip = (sec) => {
    const v = videoRef.current;
    v.currentTime = Math.min(Math.max(v.currentTime + sec, 0), v.duration || 0);
  };

  const seek = (e) => {
    videoRef.current.currentTime = Number(e.target.value);
  };

  const cycleSpeed = () => {
    const next = (speedIdx + 1) % SPEEDS.length;
    videoRef.current.playbackRate = SPEEDS[next];
    setSpeedIdx(next);
  };

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (document.fullscreenElement) document.exitFullscreen();
    else if (el.requestFullscreen) el.requestFullscreen().catch(() => {});
    else videoRef.current.webkitEnterFullscreen?.(); // iOS Safari
  };

  const toggleCC = () => {
    const track = videoRef.current.textTracks[0];
    if (!track) return;
    track.mode = cc ? "hidden" : "showing";
    setCc(!cc);
  };

  const pct = duration ? (current / duration) * 100 : 0;

  return (
    <div ref={containerRef} className={`player ${playing ? "is-playing" : ""}`}>
      <video
        ref={videoRef}
        className="player__video"
        playsInline
        preload="metadata"
        onClick={togglePlay}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setCurrent(e.target.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onDurationChange={(e) => setDuration(e.target.duration)}
      >
        {sources.map((u, i) => (
          <source key={u} src={u} type={mime(u)} onError={i === sources.length - 1 ? () => setFailed(true) : undefined} />
        ))}
        {captions && <track kind="captions" src={captions} srcLang="en" label="English" />}
      </video>

      <span className="player__watermark" aria-hidden="true"><Logo /></span>
      {failed && <div className="player__error">Video unavailable</div>}

      <div className="player__top">
        <button className="player__btn" aria-label="Back" onClick={() => window.history.back()}>
          <Svg size={20}><path d="M15 5l-7 7 7 7" /></Svg>
        </button>
        <div className="player__title">
          <strong>{title}</strong>
          <span>{subtitle}</span>
        </div>
        <button className="player__btn" aria-label="Share" onClick={onShare}>
          <Svg size={20}><path d="M4 20v-3a8 8 0 0 1 8-8h8M16 4l4 5-4 5" /></Svg>
        </button>
      </div>

      <div className="player__center">
        <button className="player__round" onClick={() => skip(-10)} aria-label="Back 10 seconds"><Skip10 /></button>
        <button className="player__round player__round--lg" onClick={togglePlay} aria-label={playing ? "Pause" : "Play"}>
          {playing ? (
            <Svg size={28} fill="currentColor"><path d="M7 5h3v14H7zM14 5h3v14h-3z" /></Svg>
          ) : (
            <Svg size={28} fill="currentColor"><path d="M8 5l11 7-11 7z" /></Svg>
          )}
        </button>
        <button className="player__round" onClick={() => skip(10)} aria-label="Forward 10 seconds"><Skip10 forward /></button>
      </div>

      <div className="player__side">
        <button className="player__side-btn" onClick={onToggleLike} aria-pressed={liked}>
          <Svg size={28} fill={liked ? "#e5322d" : "none"}>
            <path d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" />
          </Svg>
          Like
        </button>
        <button className="player__side-btn" onClick={onToggleSave} aria-pressed={saved}>
          <Svg size={28} fill={saved ? "#fff" : "none"}><path d="M6 3h12v18l-6-4-6 4z" /></Svg>
          Save
        </button>
      </div>

      <div className="player__bottom">
        <span className="player__time">{formatTime(current)} / {formatTime(duration)}</span>
        <input
          className="player__progress"
          type="range"
          min="0"
          max={duration || 0}
          step="0.1"
          value={current}
          onChange={seek}
          style={{ "--pct": `${pct}%` }}
          aria-label="Seek"
        />
        <div className="player__controls">
          <div className="player__left">
            <button className="player__chip" onClick={cycleSpeed}>{SPEEDS[speedIdx]}x</button>
            <button className={`player__chip player__cc ${cc ? "is-on" : ""}`} onClick={toggleCC} aria-pressed={cc} aria-label="Captions">
              <span>CC</span>
            </button>
          </div>
          <button className="player__round player__round--sm" onClick={toggleFullscreen} aria-label="Fullscreen">
            {fullscreen ? (
              <Svg size={19}><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" /></Svg>
            ) : (
              <Svg size={19}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></Svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
