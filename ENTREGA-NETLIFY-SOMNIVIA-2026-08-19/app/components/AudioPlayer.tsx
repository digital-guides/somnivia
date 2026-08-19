import { getCategory, type Session } from "../data/somnivia";
import type { CSSProperties } from "react";
import { ArrowLeft, Headphones, Pause, Play } from "lucide-react";
import { FavoriteButton } from "./FavoriteButton";
import { NightIcon } from "./NightIcon";
import { useAudio } from "./AudioProvider";

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function AudioPlayer({
  session,
  favorite,
  onBack,
  onToggleFavorite,
}: {
  session: Session;
  favorite: boolean;
  onBack: () => void;
  onToggleFavorite: () => void;
}) {
  const category = getCategory(session.categoryId);
  const {
    currentSession,
    isPlaying,
    currentTime,
    duration,
    error,
    playSession,
    loadSession,
    togglePlay,
    seek,
  } = useAudio();
  const isCurrent = currentSession?.id === session.id;
  const displayDuration = duration || session.durationMinutes * 60;
  const progress = isCurrent && duration ? currentTime : 0;

  const handleToggle = () => {
    if (!isCurrent) playSession(session);
    else togglePlay();
  };

  return (
    <main className="screen player-screen" id="main-content">
      <div className="player-topbar">
        <button type="button" className="back-button" onClick={onBack}>
          <ArrowLeft aria-hidden="true" /> Volver
        </button>
        <FavoriteButton
          active={favorite}
          onToggle={onToggleFavorite}
          sessionTitle={session.title}
        />
      </div>

      <section className="player-stage" aria-label={`Reproductor de ${session.title}`}>
        <div className="player-icon" aria-hidden="true">
          {category ? <NightIcon name={category.icon} compact /> : null}
        </div>
        <div className="player-copy">
          <p className="eyebrow">{category?.name}</p>
          <h1>{session.title}</h1>
          <p>Respira. Este momento es solo para ti.</p>
        </div>

        <div className="player-controls">
          <label className="sr-only" htmlFor="audio-progress">
            Progreso de {session.title}
          </label>
          <input
            id="audio-progress"
            type="range"
            min="0"
            max={displayDuration}
            step="1"
            value={Math.min(progress, displayDuration)}
            onChange={(event) => seek(Number(event.target.value))}
            onFocus={() => {
              if (!isCurrent) loadSession(session);
            }}
            className="progress-range"
            style={{
              "--progress": `${
                displayDuration ? (progress / displayDuration) * 100 : 0
              }%`,
            } as CSSProperties}
          />
          <div className="time-row" aria-live="off">
            <span>{formatTime(progress)}</span>
            <span>{formatTime(displayDuration)}</span>
          </div>
          <button
            type="button"
            className="play-button play-button--large"
            onClick={handleToggle}
            aria-label={`${isCurrent && isPlaying ? "Pausar" : "Reproducir"} ${session.title}`}
          >
            {isCurrent && isPlaying ? (
              <Pause aria-hidden="true" fill="currentColor" />
            ) : (
              <Play aria-hidden="true" fill="currentColor" />
            )}
          </button>
        </div>

        {isCurrent && error ? (
          <p className="audio-notice" role="status">{error}</p>
        ) : null}

        <aside className="sound-design-card" aria-label="Diseño sonoro de esta sesión">
          <div className="sound-design-card__header">
            <span className="sound-design-card__icon" aria-hidden="true">
              <Headphones />
            </span>
            <div>
              <p className="sound-design-card__label">Diseño sonoro de esta sesión</p>
              <p className="sound-design-card__profile">{session.binauralProfile}</p>
            </div>
          </div>
          <p className="sound-design-card__meta">
            Perfil binaural progresivo · {session.durationMinutes} min
          </p>
          <p className="sound-design-card__note">
            Para percibir la capa binaural de esta sesión, utiliza auriculares estéreo.
          </p>
        </aside>
      </section>
    </main>
  );
}
