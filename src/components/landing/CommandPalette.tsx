import { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowUpRight,
  Copy,
  Check,
  FileText,
  Moon,
  Sun,
  Monitor,
  Compass,
  FolderGit2,
  X,
} from 'lucide-react';
import { CONTACT, PROJECTS } from '../../data/portfolio';
import { useTheme } from '../../context/ThemeContext';
import { getPalette, NAV_SECTIONS } from './themeTokens';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

interface CommandItem {
  id: string;
  group: 'Sections' | 'Quick Actions' | 'Selected Projects' | 'Switch UI Mode';
  label: string;
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette = ({ open, onClose }: CommandPaletteProps) => {
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const p = getPalette(isDark);

  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands = useMemo<CommandItem[]>(() => {
    const sectionItems: CommandItem[] = NAV_SECTIONS.map((s) => ({
      id: `sec-${s.id}`,
      group: 'Sections',
      label: `Go to ${s.label}`,
      hint: `Section ${s.num}`,
      icon: <Compass size={14} />,
      run: () => {
        onClose();
        document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' });
      },
    }));

    const quickItems: CommandItem[] = [
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: copiedEmail ? 'Email copied to clipboard!' : `Copy email (${CONTACT.email})`,
        hint: 'Clipboard',
        icon: copiedEmail ? <Check size={14} style={{ color: p.emerald }} /> : <Copy size={14} />,
        run: () => {
          navigator.clipboard.writeText(CONTACT.email);
          setCopiedEmail(true);
          setTimeout(() => {
            setCopiedEmail(false);
            onClose();
          }, 800);
        },
      },
      {
        id: 'act-cv',
        group: 'Quick Actions',
        label: 'Download Curriculum Vitae (PDF)',
        hint: 'Resume',
        icon: <FileText size={14} />,
        run: () => {
          window.open(CONTACT.cv, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: isDark ? 'Switch to Light Archival Theme' : 'Switch to Dark Obsidian Theme',
        hint: 'Theme',
        icon: isDark ? <Sun size={14} /> : <Moon size={14} />,
        run: () => {
          toggleTheme();
          onClose();
        },
      },
    ];

    const projectItems: CommandItem[] = PROJECTS.map((proj) => ({
      id: `proj-${proj.title}`,
      group: 'Selected Projects',
      label: proj.title,
      hint: proj.demo ? 'Open Live Demo' : 'Open GitHub',
      icon: <FolderGit2 size={14} />,
      run: () => {
        window.open(proj.demo || proj.github, '_blank', 'noopener,noreferrer');
        onClose();
      },
    }));

    const modeItems: CommandItem[] = [
      {
        id: 'mode-macos',
        group: 'Switch UI Mode',
        label: 'Launch macOS Desktop Portfolio',
        hint: '/macos',
        icon: <Monitor size={14} />,
        run: () => {
          onClose();
          navigate('/macos');
        },
      },
      {
        id: 'mode-win',
        group: 'Switch UI Mode',
        label: 'Launch Windows 11 Desktop Portfolio',
        hint: '/windows',
        icon: <Monitor size={14} />,
        run: () => {
          onClose();
          navigate('/windows');
        },
      },
      {
        id: 'mode-cine',
        group: 'Switch UI Mode',
        label: 'Launch Cinematic Portfolio View',
        hint: '/cinematic',
        icon: <Monitor size={14} />,
        run: () => {
          onClose();
          navigate('/cinematic');
        },
      },
    ];

    return [...quickItems, ...sectionItems, ...projectItems, ...modeItems];
  }, [copiedEmail, isDark, navigate, onClose, p.emerald, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        (c.hint && c.hint.toLowerCase().includes(q))
    );
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelected(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelected((s) => (filtered.length ? (s + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelected((s) => (filtered.length ? (s - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[selected]) {
        e.preventDefault();
        filtered[selected].run();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, selected, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center pt-[12vh] px-4"
      style={{
        background: isDark ? 'rgba(4, 4, 6, 0.78)' : 'rgba(20, 20, 19, 0.45)',
        backdropFilter: 'blur(10px)',
      }}
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl overflow-hidden animate-modal-rise"
        style={{
          background: p.bgElevated,
          border: `1px solid ${p.borderStrong}`,
          boxShadow: isDark
            ? '0 30px 90px rgba(0, 0, 0, 0.8)'
            : '0 30px 80px rgba(20, 20, 19, 0.22)',
        }}
      >
        {/* Search Header */}
        <div
          className="flex items-center gap-3 px-4 py-3.5"
          style={{ borderBottom: `1px solid ${p.border}` }}
        >
          <Search size={16} style={{ color: p.accent }} />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
            placeholder="Jump to section, project, action, or OS mode..."
            className="flex-1 bg-transparent outline-none text-sm font-medium"
            style={{ color: p.ink }}
          />
          <button
            onClick={onClose}
            className="p-1 rounded-md"
            style={{ color: p.inkMuted, background: 'transparent', border: 'none', cursor: 'pointer' }}
            aria-label="Close palette"
          >
            <X size={15} />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto p-2 custom-scrollbar">
          {filtered.length === 0 ? (
            <div className="py-10 text-center text-sm" style={{ color: p.inkMuted }}>
              No matching commands found.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selected;
              const prevGroup = idx > 0 ? filtered[idx - 1].group : null;
              return (
                <div key={item.id}>
                  {item.group !== prevGroup && (
                    <div
                      className="px-3 pt-3 pb-1.5 font-mono-tech text-[10px] uppercase tracking-[0.16em]"
                      style={{ color: p.inkMuted }}
                    >
                      {item.group}
                    </div>
                  )}
                  <button
                    onMouseEnter={() => setSelected(idx)}
                    onClick={item.run}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors"
                    style={{
                      background: active ? p.accentSoft : 'transparent',
                      border: `1px solid ${active ? p.accentBorder : 'transparent'}`,
                      color: active ? p.ink : p.inkSecondary,
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ color: active ? p.accent : p.inkMuted }}>{item.icon}</span>
                    <span className="text-sm font-medium flex-1 truncate">{item.label}</span>
                    {item.hint && (
                      <span
                        className="font-mono-tech text-[10px] uppercase tracking-wider"
                        style={{ color: active ? p.accent : p.inkMuted }}
                      >
                        {item.hint}
                      </span>
                    )}
                    <ArrowUpRight
                      size={13}
                      style={{ color: active ? p.accent : p.inkMuted, opacity: active ? 1 : 0.4 }}
                    />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Hints */}
        <div
          className="px-4 py-2.5 flex items-center justify-between text-[11px] font-mono-tech"
          style={{
            borderTop: `1px solid ${p.border}`,
            color: p.inkMuted,
            background: p.bgSubtle,
          }}
        >
          <span>↑↓ Navigate · ↵ Select</span>
          <span>ESC Close</span>
        </div>
      </div>
    </div>
  );
};
