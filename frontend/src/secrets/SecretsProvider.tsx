import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Unlock, X } from "lucide-react";
import { SECRETS, STORAGE_KEY, TOTAL, type Secret } from "./secrets";
import styles from "./SecretsToast.module.css";

interface SecretsValue {
  found: ReadonlySet<string>;
  count: number;
  total: number;
  discover: (id: string) => void;
}

const SecretsContext = createContext<SecretsValue | null>(null);

function loadFound(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function SecretsProvider({ children }: { children: ReactNode }) {
  const [found, setFound] = useState<Set<string>>(() => new Set(loadFound()));
  const [toast, setToast] = useState<Secret | null>(null);

  const discover = useCallback((id: string) => {
    setFound((prev) => {
      if (prev.has(id)) return prev;
      const secret = SECRETS.find((s) => s.id === id);
      if (!secret) return prev;
      const next = new Set(prev);
      next.add(id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        /* ignore storage failures */
      }
      // defer the toast out of the state updater
      queueMicrotask(() => setToast(secret));
      return next;
    });
  }, []);

  // auto-dismiss the toast
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(t);
  }, [toast]);

  const value = useMemo<SecretsValue>(
    () => ({ found, count: found.size, total: TOTAL, discover }),
    [found, discover],
  );

  const complete = found.size === TOTAL;

  return (
    <SecretsContext.Provider value={value}>
      {children}
      {toast && (
        <div className={styles.toast} role="status" aria-live="polite">
          <span className={styles.icon} aria-hidden="true">
            <Unlock size={18} />
          </span>
          <div className={styles.text}>
            <p className={styles.title}>
              {complete ? "All secrets found!" : "Secret unlocked"}
            </p>
            <p className={styles.sub}>
              {toast.label} · {found.size} of {TOTAL}
            </p>
          </div>
          <button
            className={styles.close}
            onClick={() => setToast(null)}
            aria-label="Dismiss"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </SecretsContext.Provider>
  );
}

export function useSecrets(): SecretsValue {
  const ctx = useContext(SecretsContext);
  if (!ctx) throw new Error("useSecrets must be used within SecretsProvider");
  return ctx;
}
