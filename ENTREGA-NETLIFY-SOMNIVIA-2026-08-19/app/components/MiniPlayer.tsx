import { getCategory } from "../data/somnivia";
import { Pause, Play } from "lucide-react";
import { useAudio } from "./AudioProvider";
import { NightIcon } from "./NightIcon";

export function MiniPlayer({ onOpen }: { onOpen: () => void }) {
  const {
    currentSession,
    isPlaying,
    currentTime,
    duration,
    togglePlay,
  } = useAudio();

  if (!currentSession) return null;
  const category = getCategory(currentSession.categoryId);
  const progress = duration ? (currentTime / duration) * 100 : 0;

  return (
    <aside className="mini-player" aria-label="Reproductor minimizado">
      <span className="mini-player__progress" style={{ width: `${progress}%` }} />
      <button
        type="button"
        className="mini-player__main"
        onClick={onOpen}
        aria-label={`Abrir reproductor de ${currentSession.title}`}
      >
        {category ? <NightIcon name={category.icon} compact /> : null}
        <span>
          <strong>{currentSession.title}</strong>
          <small>{category?.name}</small>
        </span>
      </button>
      <button
        type="button"
        className="mini-player__toggle"
        onClick={togglePlay}
        aria-label={`${isPlaying ? "Pausar" : "Reproducir"} ${currentSession.title}`}
      >
        {isPlaying ? (
          <Pause aria-hidden="true" fill="currentColor" />
        ) : (
          <Play aria-hidden="true" fill="currentColor" />
        )}
      </button>
    </aside>
  );
}
