import {
  getCategory,
  getSessionsForCategory,
} from "../data/somnivia";
import { ArrowLeft } from "lucide-react";
import { NightIcon } from "./NightIcon";
import { SessionCard } from "./SessionCard";

export function CategoryView({
  categoryId,
  favoriteIds,
  onBack,
  onOpenSession,
  onPlaySession,
  onToggleFavorite,
}: {
  categoryId: string;
  favoriteIds: Set<string>;
  onBack: () => void;
  onOpenSession: (id: string) => void;
  onPlaySession: (id: string) => void;
  onToggleFavorite: (id: string) => void;
}) {
  const category = getCategory(categoryId);
  if (!category) return null;
  const categorySessions = getSessionsForCategory(categoryId);

  return (
    <main className="screen detail-screen" id="main-content">
      <button type="button" className="back-button" onClick={onBack}>
        <ArrowLeft aria-hidden="true" /> Volver
      </button>
      <header className="category-hero">
        <p className="eyebrow">Para esta noche</p>
        <NightIcon name={category.icon} />
        <h1>{category.name}</h1>
        <p>{category.description}</p>
        <span className="category-hero__count">2 sesiones</span>
      </header>
      <section className="session-list" aria-labelledby="sessions-title">
        <div className="section-heading">
          <h2 id="sessions-title">Elige una sesión</h2>
        </div>
        {categorySessions.map((session) => (
          <SessionCard
            key={session.id}
            session={session}
            favorite={favoriteIds.has(session.id)}
            onToggleFavorite={() => onToggleFavorite(session.id)}
            onOpen={() => onOpenSession(session.id)}
            onPlay={() => onPlaySession(session.id)}
          />
        ))}
      </section>
    </main>
  );
}
