import type { Session } from "../data/somnivia";
import { Play } from "lucide-react";
import { FavoriteButton } from "./FavoriteButton";

export function SessionCard({
  session,
  favorite,
  onToggleFavorite,
  onPlay,
  onOpen,
}: {
  session: Session;
  favorite: boolean;
  onToggleFavorite: () => void;
  onPlay: () => void;
  onOpen: () => void;
}) {
  return (
    <article className="session-card">
      <button
        className="session-card__main"
        type="button"
        onClick={onOpen}
        aria-label={`Abrir reproductor de ${session.title}`}
      >
        <span className="session-indicator" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="session-card__copy">
          <strong>{session.title}</strong>
          <small>{session.durationMinutes} min</small>
        </span>
      </button>
      <FavoriteButton
        active={favorite}
        onToggle={onToggleFavorite}
        sessionTitle={session.title}
      />
      <button
        type="button"
        className="play-button play-button--small"
        onClick={(event) => {
          event.stopPropagation();
          onPlay();
        }}
        aria-label={`Reproducir ${session.title}`}
      >
        <Play aria-hidden="true" fill="currentColor" />
      </button>
    </article>
  );
}
