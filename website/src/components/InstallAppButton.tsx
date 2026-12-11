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
    <div className="grid justify-items-end gap-1.5 max-[560px]:justify-items-start">
      <button
        className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[linear-gradient(135deg,#2d4bf0,#3c7ef2)] px-[1.1rem] py-[0.7rem] font-bold text-white shadow-[0_16px_30px_rgba(45,75,240,0.2)] transition-transform duration-150 hover:-translate-y-px"
        onClick={handleClick}
        type="button"
      >
        Instalează pe Android
      </button>
      {guidance && (
        <p className="m-0 max-w-[260px] text-right text-xs leading-[1.4] text-[#5a6884] max-[560px]:text-left" role="status">
          {guidance}
        </p>
      )}
    </div>
  );
}
