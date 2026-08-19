"use client";

import { Download } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type InstallChoice = {
  outcome: "accepted" | "dismissed";
  platform: string;
};

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<InstallChoice>;
}

type NavigatorWithStandalone = Navigator & {
  standalone?: boolean;
};

export function InstallSomniviaButton() {
  const [installPrompt, setInstallPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isIosSafari, setIsIosSafari] = useState(false);
  const [isInstalled, setIsInstalled] = useState(true);
  const [showInstallHelp, setShowInstallHelp] = useState(false);
  const helpTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let isActive = true;
    const displayMode = window.matchMedia("(display-mode: standalone)");
    const navigatorWithStandalone = navigator as NavigatorWithStandalone;
    const userAgent = navigator.userAgent.toLowerCase();
    const ios = /iphone|ipad|ipod/.test(userAgent);
    const safari = /safari/.test(userAgent) && !/crios|fxios|edgios/.test(userAgent);

    const refreshInstalledState = () => {
      setIsInstalled(displayMode.matches || navigatorWithStandalone.standalone === true);
    };
    const handleInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as BeforeInstallPromptEvent);
    };
    const handleInstalled = () => {
      setInstallPrompt(null);
      setShowInstallHelp(false);
      setIsInstalled(true);
    };

    displayMode.addEventListener("change", refreshInstalledState);
    window.addEventListener("beforeinstallprompt", handleInstallPrompt);
    window.addEventListener("appinstalled", handleInstalled);
    queueMicrotask(() => {
      if (!isActive) return;
      refreshInstalledState();
      setIsIosSafari(ios && safari);
    });

    return () => {
      isActive = false;
      displayMode.removeEventListener("change", refreshInstalledState);
      window.removeEventListener("beforeinstallprompt", handleInstallPrompt);
      window.removeEventListener("appinstalled", handleInstalled);
      if (helpTimer.current) clearTimeout(helpTimer.current);
    };
  }, []);

  const handleInstall = async () => {
    if (installPrompt) {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      setInstallPrompt(null);
      if (choice.outcome === "accepted") setIsInstalled(true);
      return;
    }

    setShowInstallHelp(true);
    if (helpTimer.current) clearTimeout(helpTimer.current);
    helpTimer.current = setTimeout(() => setShowInstallHelp(false), 9000);
  };

  if (isInstalled) return null;

  return (
    <div className="install-control">
      <button
        type="button"
        className="install-button"
        onClick={handleInstall}
        aria-describedby={showInstallHelp ? "install-help" : undefined}
      >
        <Download aria-hidden="true" />
        Instalar Somnivia
      </button>
      {showInstallHelp ? (
        <p className="install-help" id="install-help" role="status">
          {isIosSafari
            ? "En Safari, toca Compartir y luego “Añadir a pantalla de inicio”."
            : "Abre el menú de tu navegador y selecciona “Instalar aplicación” o “Añadir a pantalla de inicio”."}
        </p>
      ) : null}
    </div>
  );
}
