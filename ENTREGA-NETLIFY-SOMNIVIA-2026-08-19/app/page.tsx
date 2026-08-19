import type { Metadata } from "next";
import { AppShell } from "./components/AppShell";

export const metadata: Metadata = {
  title: "Biblioteca nocturna",
  description:
    "Sesiones de audio para encontrar la calma que necesitas esta noche.",
};

export default function Home() {
  return <AppShell />;
}
