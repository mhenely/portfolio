import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { useNavigate } from "react-router-dom";
import {
  Home,
  FolderGit2,
  User,
  Wrench,
  Mail,
  Download,
  Lock,
  Terminal,
  ChevronRight,
  CornerDownLeft,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./icons/BrandIcons";
import { useSecrets } from "../secrets/SecretsProvider";
import { profile } from "../data/profile";
import styles from "./CommandPalette.module.css";

interface Command {
  id: string;
  label: string;
  icon: ReactNode;
  run: () => void;
}

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreFocusRef = useRef<HTMLElement | null>(null);
  const navigate = useNavigate();
  const { discover } = useSecrets();

  const openPalette = useCallback(() => {
    setOpen(true);
    discover("palette");
  }, [discover]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const commands = useMemo<Command[]>(() => {
    const go = (to: string) => () => navigate(to);
    const list: Command[] = [
      {
        id: "home",
        label: "Go to top",
        icon: <Home size={17} />,
        run: go("/"),
      },
      {
        id: "projects",
        label: "View projects",
        icon: <FolderGit2 size={17} />,
        run: go("/#projects"),
      },
      {
        id: "about",
        label: "About me",
        icon: <User size={17} />,
        run: go("/#about"),
      },
      {
        id: "skills",
        label: "Skills & tech",
        icon: <Wrench size={17} />,
        run: go("/#skills"),
      },
      {
        id: "contact",
        label: "Contact",
        icon: <Mail size={17} />,
        run: go("/#contact"),
      },
    ];
    if (profile.resumeUrl) {
      list.push({
        id: "resume",
        label: "Download résumé (PDF)",
        icon: <Download size={17} />,
        run: () => {
          const a = document.createElement("a");
          a.href = profile.resumeUrl;
          a.download = "";
          a.click();
        },
      });
    }
    list.push({
      id: "email",
      label: "Email me",
      icon: <Mail size={17} />,
      run: () => {
        window.location.href = `mailto:${profile.email}`;
      },
    });
    if (profile.github) {
      list.push({
        id: "github",
        label: "GitHub profile",
        icon: <GithubIcon size={16} />,
        run: () => window.open(profile.github, "_blank", "noopener"),
      });
    }
    if (profile.linkedin) {
      list.push({
        id: "linkedin",
        label: "LinkedIn profile",
        icon: <LinkedinIcon size={16} />,
        run: () => window.open(profile.linkedin, "_blank", "noopener"),
      });
    }
    list.push(
      {
        id: "top-secret",
        label: "Open classified files",
        icon: <Lock size={17} />,
        run: go("/top-secret"),
      },
      {
        id: "sudo",
        label: "sudo hire-me",
        icon: <Terminal size={17} />,
        run: () => {
          discover("sudo");
          navigate("/#contact");
        },
      },
    );
    return list;
  }, [navigate, discover]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.id.includes(q),
    );
  }, [commands, query]);

  // global shortcuts: ⌘K / Ctrl+K, "/" to open; Esc to close
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const el = e.target as HTMLElement | null;
      const typing =
        el?.tagName === "INPUT" ||
        el?.tagName === "TEXTAREA" ||
        el?.isContentEditable;
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((v) => {
          if (!v) discover("palette");
          return !v;
        });
      } else if (e.key === "/" && !typing && !open) {
        e.preventDefault();
        openPalette();
      } else if (e.key === "Escape" && open) {
        close();
      }
    }
    function onOpenEvent() {
      openPalette();
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("palette:open", onOpenEvent);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("palette:open", onOpenEvent);
    };
  }, [open, openPalette, close, discover]);

  // when opening: remember focus + lock body scroll; restore both on close
  useEffect(() => {
    if (!open) return;
    restoreFocusRef.current = document.activeElement as HTMLElement | null;
    inputRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      restoreFocusRef.current?.focus?.();
    };
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  // keep the active option scrolled into view
  useEffect(() => {
    if (!open) return;
    const el = panelRef.current?.querySelectorAll('[role="option"]')[active] as
      | HTMLElement
      | undefined;
    el?.scrollIntoView?.({ block: "nearest" });
  }, [active, open]);

  if (!open) return null;

  const run = (cmd: Command) => {
    close();
    cmd.run();
  };

  function onInputKeyDown(e: ReactKeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const cmd = filtered[active];
      if (cmd) run(cmd);
    }
  }

  // the search input is the only tab stop (list nav is via arrow keys),
  // so trap Tab by keeping focus on it
  function onPanelKeyDown(e: ReactKeyboardEvent) {
    if (e.key === "Tab") {
      e.preventDefault();
      inputRef.current?.focus();
    }
  }

  const activeId = filtered[active] ? `cmd-${filtered[active].id}` : undefined;

  return (
    <div className={styles.backdrop} onClick={close}>
      <div
        ref={panelRef}
        className={styles.panel}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onPanelKeyDown}
      >
        <div className={styles.inputRow}>
          <Terminal size={18} className={styles.inputIcon} aria-hidden="true" />
          <input
            ref={inputRef}
            className={styles.input}
            placeholder="Type a command or search…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onInputKeyDown}
            aria-label="Command palette search"
            role="combobox"
            aria-expanded="true"
            aria-controls="cmd-listbox"
            aria-activedescendant={activeId}
            autoComplete="off"
            spellCheck={false}
          />
        </div>

        <ul
          id="cmd-listbox"
          className={styles.list}
          role="listbox"
          aria-label="Commands"
        >
          {filtered.length === 0 && (
            <li className={styles.empty}>No commands match “{query}”.</li>
          )}
          {filtered.map((cmd, i) => (
            <li
              key={cmd.id}
              id={`cmd-${cmd.id}`}
              role="option"
              aria-selected={i === active}
            >
              <button
                className={`${styles.item} ${i === active ? styles.activeItem : ""}`}
                onClick={() => run(cmd)}
                onMouseMove={() => setActive(i)}
                tabIndex={-1}
              >
                <span className={styles.itemIcon}>{cmd.icon}</span>
                <span className={styles.itemLabel}>{cmd.label}</span>
                <ChevronRight
                  size={15}
                  className={styles.itemArrow}
                  aria-hidden="true"
                />
              </button>
            </li>
          ))}
        </ul>

        <div className={styles.footer}>
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>
              <CornerDownLeft size={11} />
            </kbd>{" "}
            select
          </span>
          <span>
            <kbd>esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  );
}
