import { categories, getCategory, type Session } from "../data/somnivia";
import { ChevronRight, Heart, Play } from "lucide-react";
import { BrandName } from "./BrandName";
import { InstallSomniviaButton } from "./InstallSomniviaButton";
import { NightIcon } from "./NightIcon";

export function HomeView({
  favoriteSessions,
  lastSession,
  onOpenCategory,
  onOpenSession,
  onOpenFavorites,
}: {
  favoriteSessions: Session[];
  lastSession: Session | null;
  onOpenCategory: (id: string) => void;
  onOpenSession: (id: string) => void;
  onOpenFavorites: () => void;
}) {
  const lastCategory = lastSession
    ? getCategory(lastSession.categoryId)
    : undefined;

  return (
    <main className="screen home-screen" id="main-content">
      <header className="brand-header">
        <BrandName className="brand-name--header" />
        <InstallSomniviaButton />
      </header>

      <section className="welcome-block">
        <p className="eyebrow">Buenas noches</p>
        <h1>¿Qué necesitas<br />esta noche?</h1>
        <p className="intro">Elige cómo quieres sentirte antes de descansar.</p>
      </section>

      {lastSession && lastCategory ? (
        <section className="continue-section" aria-labelledby="continue-title">
          <div className="section-heading">
            <h2 id="continue-title">Continuar escuchando</h2>
          </div>
          <button
            type="button"
            className="continue-card"
            onClick={() => onOpenSession(lastSession.id)}
          >
            <span className="continue-card__icon" aria-hidden="true"><Play /></span>
            <span>
              <strong>{lastSession.title}</strong>
              <small>{lastCategory.name} · {lastSession.durationMinutes} min</small>
            </span>
            <ChevronRight className="chevron" aria-hidden="true" />
          </button>
        </section>
      ) : null}

      <section className="category-section" aria-label="Necesidades para esta noche">
        <div className="category-grid">
          {categories.map((category) => (
            <button
              type="button"
              className="category-card"
              key={category.id}
              onClick={() => onOpenCategory(category.id)}
            >
              <NightIcon name={category.icon} />
              <span className="category-card__copy">
                <strong>{category.name}</strong>
                <small>{category.description}</small>
              </span>
              <ChevronRight className="category-card__arrow" aria-hidden="true" />
            </button>
          ))}
        </div>
      </section>

      {favoriteSessions.length > 0 ? (
        <section className="favorites-preview" aria-labelledby="favorites-preview-title">
          <div className="section-heading">
            <h2 id="favorites-preview-title">Favoritos</h2>
            <button type="button" onClick={onOpenFavorites}>Ver todos</button>
          </div>
          <div className="favorite-chips">
            {favoriteSessions.slice(0, 3).map((session) => (
              <button
                type="button"
                key={session.id}
                onClick={() => onOpenSession(session.id)}
              >
                <Heart aria-hidden="true" fill="currentColor" />
                {session.title}
              </button>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}
