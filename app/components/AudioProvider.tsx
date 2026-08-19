"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { getSession, type Session } from "../data/somnivia";

const LAST_SESSION_KEY = "somnivia:last-session";
const AUDIO_ERROR_MESSAGE =
  "No pudimos reproducir esta sesión. Comprueba tu conexión e inténtalo de nuevo.";

type AudioContextValue = {
  currentSession: Session | null;
  lastSession: Session | null;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  error: string | null;
  playSession: (session: Session) => void;
  loadSession: (session: Session) => void;
  togglePlay: () => void;
  seek: (time: number) => void;
};

const AudioContext = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentSession, setCurrentSession] = useState<Session | null>(null);
  const [lastSession, setLastSession] = useState<Session | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const storedId = window.localStorage.getItem(LAST_SESSION_KEY);
    if (storedId) setLastSession(getSession(storedId) ?? null);

    const audio = new Audio();
    audio.preload = "metadata";
    audioRef.current = audio;

    const onTimeUpdate = () => setCurrentTime(audio.currentTime || 0);
    const onDurationChange = () =>
      setDuration(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onPlay = () => {
      setIsPlaying(true);
      setError(null);
    };
    const onPause = () => setIsPlaying(false);
    const onEnded = () => setIsPlaying(false);
    const onError = () => {
      setIsPlaying(false);
      setError(AUDIO_ERROR_MESSAGE);
    };

    audio.addEventListener("timeupdate", onTimeUpdate);
    audio.addEventListener("durationchange", onDurationChange);
    audio.addEventListener("loadedmetadata", onDurationChange);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnded);
    audio.addEventListener("error", onError);

    return () => {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      audio.removeEventListener("timeupdate", onTimeUpdate);
      audio.removeEventListener("durationchange", onDurationChange);
      audio.removeEventListener("loadedmetadata", onDurationChange);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnded);
      audio.removeEventListener("error", onError);
      audioRef.current = null;
    };
  }, []);

  const remember = useCallback((session: Session) => {
    window.localStorage.setItem(LAST_SESSION_KEY, session.id);
    setLastSession(session);
  }, []);

  const prepareSession = useCallback(
    (session: Session) => {
      const audio = audioRef.current;
      if (!audio) return null;

      if (currentSession?.id !== session.id) {
        audio.pause();
        audio.currentTime = 0;
        audio.src = session.audioSrc;
        audio.load();
        setCurrentSession(session);
        setCurrentTime(0);
        setDuration(0);
        setError(null);
      }

      remember(session);
      return audio;
    },
    [currentSession?.id, remember],
  );

  const loadSession = useCallback(
    (session: Session) => {
      prepareSession(session);
    },
    [prepareSession],
  );

  const playSession = useCallback(
    (session: Session) => {
      const audio = prepareSession(session);
      if (!audio) return;
      void audio.play().catch(() => {
        setIsPlaying(false);
        setError(AUDIO_ERROR_MESSAGE);
      });
    },
    [prepareSession],
  );

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !currentSession) return;
    if (audio.paused) {
      void audio.play().catch(() => {
        setIsPlaying(false);
        setError(AUDIO_ERROR_MESSAGE);
      });
    } else {
      audio.pause();
    }
  }, [currentSession]);

  const seek = useCallback((time: number) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;
    audio.currentTime = Math.min(Math.max(time, 0), audio.duration);
    setCurrentTime(audio.currentTime);
  }, []);

  const value = useMemo(
    () => ({
      currentSession,
      lastSession,
      isPlaying,
      currentTime,
      duration,
      error,
      playSession,
      loadSession,
      togglePlay,
      seek,
    }),
    [
      currentSession,
      lastSession,
      isPlaying,
      currentTime,
      duration,
      error,
      playSession,
      loadSession,
      togglePlay,
      seek,
    ],
  );

  return <AudioContext.Provider value={value}>{children}</AudioContext.Provider>;
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (!context) throw new Error("useAudio must be used inside AudioProvider");
  return context;
}
