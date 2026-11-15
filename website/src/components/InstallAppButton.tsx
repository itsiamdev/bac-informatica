import { useEffect, useState } from "react";

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export default function InstallAppButton() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [guidance, setGuidance] = useState("");
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    setIsInstalled(window.matchMedia("(display-mode: standalone)").matches);

    const handleInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setInstallPrompt(null);
      setGuidance("Aplicația a fost instalată.");
    };

    window.addEventListener("beforeinstallprompt", handleInstallPrompt);
    window.addEventListener("appinstalled", handleAppInstalled);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleInstallPrompt);
      window.removeEventListener("appinstalled", handleAppInstalled);
    };
  }, []);

  const handleClick = async () => {
    if (!installPrompt) {
      setGuidance(
        "Pe Android, deschide meniul Chrome și alege „Instalează aplicația” sau „Adaugă pe ecranul de pornire”.",
      );
      return;
    }

    await installPrompt.prompt();
    const { outcome } = await installPrompt.userChoice;
    setInstallPrompt(null);
    setGuidance(
      outcome === "accepted"
        ? "Urmează pașii de pe ecran pentru a finaliza instalarea."
        : "Poți instala aplicația mai târziu din meniul browserului.",
    );
  };

  if (isInstalled) {
    return null;
  }

  return (
    <div className="install-action">
      <button className="primary-button small" onClick={handleClick} type="button">
        Instalează pe Android
      </button>
      {guidance && (
        <p className="install-guidance" role="status">
          {guidance}
        </p>
      )}
    </div>
  );
}
