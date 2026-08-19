import type { Session } from "../data/somnivia";
import { ArrowLeft } from "lucide-react";
import { SessionCard } from "./SessionCard";

export function FavoritesView({
  sessions,
  onBack,
  onOpenSession,
  onPlaySession,
  onToggleFavorite,
}: {
  sessions: Session[];
  onBack: () => void;
  onOpenSession: (id: string) => void;
  onPlaySession: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}) {
  return (
    <main className="screen detail-screen" id="main-content">
      <button type="button" className="back-button" onClick={onBack}>
        <ArrowLeft aria-hidden="true" /> Volver
      </button>
      <header className="simple-hero">
        <p className="eyebrow">Tu selección</p>
        <h1>Favoritos</h1>
        <p>Tus sesiones elegidas, siempre a mano.</p>
      </header>
      <section className="session-list" aria-label="Sesiones favoritas">
        {sessions.map((session) => (
          <SessionCard
            key={session.id}
            session={session}
            favorite
            onToggleFavorite={() => onToggleFavorite(session.id)}
            onOpen={() => onOpenSession(session.id)}
            onPlay={() => onPlaySession(session.id)}
          />
        ))}
      </section>
    </main>
  );
}
