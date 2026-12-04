import { useEffect, useRef, useState } from "react"

type MusicPlayerProps = {
  language: "en" | "fr"
}

const PREFERENCE_KEY = "portfolio-music-paused"

export default function MusicPlayer({ language }: MusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const isFrench = language === "fr"

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = 0.2
    audio.loop = true

    const onPlay = () => setIsPlaying(true)
    const onPause = () => setIsPlaying(false)
    const onError = () => setIsPlaying(false)

    audio.addEventListener("play", onPlay)
    audio.addEventListener("pause", onPause)
    audio.addEventListener("error", onError)

    if (window.localStorage.getItem(PREFERENCE_KEY) !== "paused") {
      audio.play().catch(() => setIsPlaying(false))
    }

    return () => {
      audio.removeEventListener("play", onPlay)
      audio.removeEventListener("pause", onPause)
      audio.removeEventListener("error", onError)
    }
  }, [])

  const togglePlayback = () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      window.localStorage.removeItem(PREFERENCE_KEY)
      audio.play().catch(() => setIsPlaying(false))
    } else {
      window.localStorage.setItem(PREFERENCE_KEY, "paused")
      audio.pause()
    }
  }

  return (
    <aside className="music-player">
      <audio ref={audioRef} src="/music/fur-elise.ogg" preload="auto" loop />
      <button
        className="music-player-button"
        type="button"
        data-playing={isPlaying}
        aria-label={isPlaying
          ? (isFrench ? "Mettre la musique en pause" : "Pause music")
          : (isFrench ? "Lancer la musique" : "Play music")}
        aria-pressed={isPlaying}
        onClick={togglePlayback}
      >
        {isPlaying ? (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5h3v14H8zM15 5h3v14h-3z" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M8 5.8v12.4a.8.8 0 0 0 1.2.7l10-6.2a.8.8 0 0 0 0-1.4l-10-6.2a.8.8 0 0 0-1.2.7Z" />
          </svg>
        )}
      </button>
    </aside>
  )
}
