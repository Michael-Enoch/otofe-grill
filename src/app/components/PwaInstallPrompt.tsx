import { useEffect, useState } from "react";
import { Download, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
  prompt: () => Promise<void>;
}

const STORAGE_KEY = "otofe-install-prompt-dismissed-v1";

interface PwaInstallPromptProps {
  readonly hidden?: boolean;
}

export function PwaInstallPrompt({ hidden = false }: PwaInstallPromptProps) {
  const [installEvent, setInstallEvent] = useState<BeforeInstallPromptEvent | null>(null);
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "true";
    } catch {
      return false;
    }
  });
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () => window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
  }, []);

  const dismiss = () => {
    setDismissed(true);
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Prompt dismissal can stay session-only if storage fails.
    }
  };

  const install = async () => {
    if (!installEvent) return;
    await installEvent.prompt();
    const choice = await installEvent.userChoice;
    if (choice.outcome === "accepted") {
      setInstallEvent(null);
      dismiss();
    }
  };

  return (
    <AnimatePresence>
      {installEvent && !dismissed && !hidden ? (
        <motion.aside
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
          role="status"
          aria-label="Install Otofe Grill app"
          className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-3 right-3 z-50 border border-[#C58B42]/55 bg-[#EFE1CF] p-3 text-[#15120F] shadow-[0_18px_50px_rgba(18,16,14,0.24)] sm:left-auto sm:bottom-5 sm:right-5 sm:max-w-sm sm:p-4"
        >
          <div className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#12100E] text-[#D7A45E]">
              <Download size={18} aria-hidden="true" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">Add Otofe Grill to your home screen</p>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Open the menu faster next time and keep the ordering experience app-like.
              </p>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={install}
                  className="min-h-11 cursor-pointer bg-[#12100E] px-4 text-[11px] uppercase tracking-[0.12em] text-[#F7EFE4] transition-colors hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#C58B42]"
                >
                  Install
                </button>
                <button
                  type="button"
                  onClick={dismiss}
                  className="min-h-11 cursor-pointer border border-[#C58B42]/55 px-4 text-[11px] uppercase tracking-[0.12em] text-[#9C6D35] transition-colors hover:bg-[#C58B42] hover:text-[#12100E] focus-visible:outline-2 focus-visible:outline-[#C58B42]"
                >
                  Later
                </button>
              </div>
            </div>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Dismiss install prompt"
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-[#C58B42]"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>
        </motion.aside>
      ) : null}
    </AnimatePresence>
  );
}
