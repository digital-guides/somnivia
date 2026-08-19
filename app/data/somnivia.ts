export type IconName = "moon" | "cloud" | "wave" | "return" | "star";

export const AUDIO_BASE_URL =
  "https://pub-b625e435f0674356a711f7fcdb174584.r2.dev";

export const getAudioUrl = (audioFileName: string) =>
  `${AUDIO_BASE_URL}/${audioFileName}`;

export type SessionConfig = {
  id: string;
  categoryId: string;
  title: string;
  description: string;
  durationMinutes: number;
  binauralProfile: string;
  audioFileName: string;
};

export type Session = SessionConfig & {
  audioSrc: string;
};

export type Category = {
  id: string;
  name: string;
  description: string;
  icon: IconName;
  tone: "navy" | "mist" | "sand" | "blue" | "night";
};

export const categories: Category[] = [
  {
    id: "apagar-la-mente",
    name: "Apagar la mente",
    description: "Para cuando los pensamientos no paran",
    icon: "moon",
    tone: "navy",
  },
  {
    id: "prepararme-para-dormir",
    name: "Prepararme para dormir",
    description: "Para entrar progresivamente en modo descanso",
    icon: "cloud",
    tone: "mist",
  },
  {
    id: "soltar-tension",
    name: "Soltar tensión",
    description: "Para bajar revoluciones después de un día intenso",
    icon: "wave",
    tone: "sand",
  },
  {
    id: "volver-a-dormir",
    name: "Volver a dormir",
    description: "Para cuando despiertas durante la noche",
    icon: "return",
    tone: "blue",
  },
  {
    id: "relajacion-profunda",
    name: "Relajación profunda",
    description:
      "Para noches en las que simplemente necesitas desconectar",
    icon: "star",
    tone: "night",
  },
];

export const sessionCatalog: SessionConfig[] = [
  {
    id: "mente-acelerada",
    categoryId: "apagar-la-mente",
    title: "Mente acelerada",
    description: "Para cuando los pensamientos no paran",
    durationMinutes: 30,
    binauralProfile: "10 → 8 → 7 Hz",
    audioFileName: "somnivia-01-mente-acelerada.MP3",
  },
  {
    id: "soltar-pensamientos",
    categoryId: "apagar-la-mente",
    title: "Soltar pensamientos",
    description: "Para cuando los pensamientos no paran",
    durationMinutes: 30,
    binauralProfile: "9 → 7 Hz",
    audioFileName: "somnivia-02-soltar-pensamientos.MP3",
  },
  {
    id: "transicion-al-descanso",
    categoryId: "prepararme-para-dormir",
    title: "Transición al descanso",
    description: "Para entrar progresivamente en modo descanso",
    durationMinutes: 30,
    binauralProfile: "8 → 6 Hz",
    audioFileName: "somnivia-03-transicion-al-descanso.MP3",
  },
  {
    id: "desconexion-nocturna",
    categoryId: "prepararme-para-dormir",
    title: "Desconexión nocturna",
    description: "Para entrar progresivamente en modo descanso",
    durationMinutes: 30,
    binauralProfile: "7 → 5 Hz",
    audioFileName: "somnivia-04-desconexion-nocturna.MP3",
  },
  {
    id: "bajar-revoluciones",
    categoryId: "soltar-tension",
    title: "Bajar revoluciones",
    description: "Para bajar revoluciones después de un día intenso",
    durationMinutes: 30,
    binauralProfile: "10 → 8 Hz",
    audioFileName: "somnivia-05-bajar-revoluciones.MP3",
  },
  {
    id: "relajacion-corporal",
    categoryId: "soltar-tension",
    title: "Relajación corporal",
    description: "Para bajar revoluciones después de un día intenso",
    durationMinutes: 30,
    binauralProfile: "9 → 7,5 Hz",
    audioFileName: "somnivia-06-relajacion-corporal.MP3",
  },
  {
    id: "regreso-al-descanso",
    categoryId: "volver-a-dormir",
    title: "Regreso al descanso",
    description: "Para cuando despiertas durante la noche",
    durationMinutes: 30,
    binauralProfile: "6 → 4,5 Hz",
    audioFileName: "somnivia-07-regreso-al-descanso.MP3",
  },
  {
    id: "madrugada-tranquila",
    categoryId: "volver-a-dormir",
    title: "Madrugada tranquila",
    description: "Para cuando despiertas durante la noche",
    durationMinutes: 30,
    binauralProfile: "5,5 → 4 Hz",
    audioFileName: "somnivia-08-madrugada-tranquila.MP3",
  },
  {
    id: "relajacion-profunda",
    categoryId: "relajacion-profunda",
    title: "Relajación profunda",
    description: "Para noches en las que simplemente necesitas desconectar",
    durationMinutes: 30,
    binauralProfile: "8 → 5 Hz",
    audioFileName: "somnivia-09-relajacion-profunda.MP3",
  },
  {
    id: "calma-nocturna",
    categoryId: "relajacion-profunda",
    title: "Calma nocturna",
    description: "Para noches en las que simplemente necesitas desconectar",
    durationMinutes: 30,
    binauralProfile: "7 → 5,5 Hz",
    audioFileName: "somnivia-10-calma-nocturna.MP3",
  },
];

export const sessions: Session[] = sessionCatalog.map((session) => ({
  ...session,
  audioSrc: getAudioUrl(session.audioFileName),
}));

export const getCategory = (id: string) =>
  categories.find((category) => category.id === id);

export const getSession = (id: string) =>
  sessions.find((session) => session.id === id);

export const getSessionsForCategory = (categoryId: string) =>
  sessions.filter((session) => session.categoryId === categoryId);
