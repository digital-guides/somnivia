"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Heart, House } from "lucide-react";
import { sessions } from "../data/somnivia";
import { AudioPlayer } from "./AudioPlayer";
import { AudioProvider, useAudio } from "./AudioProvider";
import { CategoryView } from "./CategoryView";
import { FavoritesView } from "./FavoritesView";
import { HomeView } from "./HomeView";
import { MiniPlayer } from "./MiniPlayer";
import { PwaRegister } from "./PwaRegister";

const FAVORITES_KEY = "somnivia:favorites";

type View =
  | { name: "home" }
  | { name: "category"; id: string }
  | { name: "player"; id: string }
  | { name: "favorites" };

function parseView(): View {
  const params = new URLSearchParams(window.location.search);
  const view = params.get("view");
  const id = params.get("id");
  if (view === "category" && id) return { name: "category", id };
  if (view === "player" && id) return { name: "player", id };
  if (view === "favorites") return { name: "favorites" };
  return { name: "home" };
}

function SomniviaApp() {
  const [view, setView] = useState<View>({ name: "home" });
  const [playerReturnView, setPlayerReturnView] = useState<View | null>(null);
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const { currentSession, lastSession, playSession, loadSession } = useAudio();

  useEffect(() => {
    setView(parseView());
    try {
      const stored = JSON.parse(
        window.localStorage.getItem(FAVORITES_KEY) ?? "[]",
      ) as string[];
      setFavoriteIds(new Set(stored));
    } catch {
      window.localStorage.removeItem(FAVORITES_KEY);
    }
    const onPopState = () => setView(parseView());
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const navigate = useCallback((next: View) => {
    const params = new URLSearchParams();
    if (next.name !== "home") params.set("view", next.name);
    if ("id" in next) params.set("id", next.id);
    const query = params.toString();
    window.history.pushState({}, "", query ? `/?${query}` : "/");
    setView(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavoriteIds((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify([...next]));
      return next;
    });
  }, []);

  const favoriteSessions = useMemo(
    () => sessions.filter((session) => favoriteIds.has(session.id)),
    [favoriteIds],
  );

  const openPlayer = useCallback(
    (id: string) => {
      const session = sessions.find((item) => item.id === id);
      if (!session) return;
      setPlayerReturnView(view);
      loadSession(session);
      navigate({ name: "player", id });
    },
    [loadSession, navigate, view],
  );

  const playAndOpen = useCallback(
    (id: string) => {
      const session = sessions.find((item) => item.id === id);
      if (!session) return;
      setPlayerReturnView(view);
      playSession(session);
      navigate({ name: "player", id });
    },
    [navigate, playSession, view],
  );

  const openCurrentPlayer = useCallback(() => {
    if (!currentSession) return;
    setPlayerReturnView(view);
    navigate({ name: "player", id: currentSession.id });
  }, [currentSession, navigate, view]);

  let content;
  if (view.name === "category") {
    content = (
      <CategoryView
        categoryId={view.id}
        favoriteIds={favoriteIds}
        onBack={() => navigate({ name: "home" })}
        onOpenSession={openPlayer}
        onPlaySession={playAndOpen}
        onToggleFavorite={toggleFavorite}
      />
    );
  } else if (view.name === "player") {
    const session = sessions.find((item) => item.id === view.id);
    content = session ? (
      <AudioPlayer
        session={session}
        favorite={favoriteIds.has(session.id)}
        onBack={() =>
          navigate(
            playerReturnView && playerReturnView.name !== "player"
              ? playerReturnView
              : { name: "category", id: session.categoryId },
          )
        }
        onToggleFavorite={() => toggleFavorite(session.id)}
      />
    ) : (
      <HomeView
        favoriteSessions={favoriteSessions}
        lastSession={lastSession}
        onOpenCategory={(id) => navigate({ name: "category", id })}
        onOpenSession={openPlayer}
        onOpenFavorites={() => navigate({ name: "favorites" })}
      />
    );
  } else if (view.name === "favorites" && favoriteSessions.length > 0) {
    content = (
      <FavoritesView
        sessions={favoriteSessions}
        onBack={() => navigate({ name: "home" })}
        onOpenSession={openPlayer}
        onPlaySession={playAndOpen}
        onToggleFavorite={toggleFavorite}
      />
    );
  } else {
    content = (
      <HomeView
        favoriteSessions={favoriteSessions}
        lastSession={lastSession}
        onOpenCategory={(id) => navigate({ name: "category", id })}
        onOpenSession={openPlayer}
        onOpenFavorites={() => navigate({ name: "favorites" })}
      />
    );
  }

  return (
    <div className={`app-shell${currentSession ? " has-mini-player" : ""}`}>
      <a className="skip-link" href="#main-content">Saltar al contenido</a>
      {content}
      {view.name !== "player" && currentSession ? (
        <MiniPlayer onOpen={openCurrentPlayer} />
      ) : null}
      <nav className="bottom-nav" aria-label="Navegación principal">
        <button
          type="button"
          className={view.name === "home" ? "is-active" : ""}
          onClick={() => navigate({ name: "home" })}
          aria-current={view.name === "home" ? "page" : undefined}
        >
          <House aria-hidden="true" />
          Inicio
        </button>
        {favoriteSessions.length > 0 ? (
          <button
            type="button"
            className={view.name === "favorites" ? "is-active" : ""}
            onClick={() => navigate({ name: "favorites" })}
            aria-current={view.name === "favorites" ? "page" : undefined}
          >
            <Heart aria-hidden="true" fill="currentColor" />
            Favoritos
          </button>
        ) : null}
      </nav>
      <PwaRegister />
    </div>
  );
}

export function AppShell() {
  return (
    <AudioProvider>
      <SomniviaApp />
    </AudioProvider>
  );
}
