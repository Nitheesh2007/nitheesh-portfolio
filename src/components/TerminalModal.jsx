import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2, Trash2 } from 'lucide-react';
import { usePortfolio, ACCENT_PRESETS } from '../context/PortfolioContext';
import { projects, miniProjects } from '../data/projects';
import { allSkills } from '../data/skills';
import { education } from '../data/education';
import { achievements } from '../data/achievements';

const COMMAND_LIST = [
  'help',
  'whoami',
  'about',
  'skills',
  'projects',
  'education',
  'achievements',
  'contact',
  'neofetch',
  'theme',
  'accent',
  'resume',
  'goto',
  'date',
  'clear',
];

export default function TerminalModal() {
  const {
    terminalOpen,
    setTerminalOpen,
    themeMode,
    setThemeMode,
    accentTheme,
    setAccentTheme,
    setResumeOpen,
    setSelectedProject,
    scrollToSection,
    addToast,
  } = usePortfolio();

  const [input, setInput] = useState('');
  const [expanded, setExpanded] = useState(false);
  const [history, setHistory] = useState([
    {
      type: 'system',
      text: 'Welcome to NitheeshOS v2.0 — Interactive Portfolio Shell. Type "help" to see available commands.',
    },
  ]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [cmdPointer, setCmdPointer] = useState(-1);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (terminalOpen) {
      setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [terminalOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const appendLines = (entries) => {
    setHistory((prev) => [...prev, ...entries]);
  };

  const runCommand = (raw) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setCmdHistory((prev) => [trimmed, ...prev]);
    setCmdPointer(-1);

    const [cmdRaw, ...args] = trimmed.split(/\s+/);
    const cmd = cmdRaw.toLowerCase();
    const argStr = args.join(' ').toLowerCase();

    const echoEntry = { type: 'input', text: trimmed };

    switch (cmd) {
      case 'help':
        appendLines([
          echoEntry,
          {
            type: 'output',
            text: [
              'Available Commands:',
              '  whoami            - Quick identity summary',
              '  about             - Read bio & academic focus',
              '  skills            - List languages, frameworks & tools',
              '  projects          - List featured & mini projects',
              '  open <query>      - Open project modal (e.g. open food)',
              '  education         - Show education timeline',
              '  achievements      - Show competition awards',
              '  contact           - Show email & social links',
              '  neofetch          - Display system-style developer card',
              '  theme <dark|light>- Switch light/dark theme',
              '  accent <name>     - Set accent (blue, emerald, violet, cyan, amber)',
              '  goto <section>    - Scroll to section (home, about, skills, projects, contact)',
              '  resume            - Open printable CV modal',
              '  date              - Show current local time',
              '  clear             - Clear terminal buffer',
            ].join('\n'),
          },
        ]);
        break;

      case 'whoami':
        appendLines([
          echoEntry,
          {
            type: 'output',
            text: 'Nitheesh Y — M.Sc. Software Systems Student @ Kongu Engineering College (Erode, Tamil Nadu, India)',
          },
        ]);
        break;

      case 'about':
        appendLines([
          echoEntry,
          {
            type: 'output',
            text: 'Student Developer pursuing M.Sc. Software Systems (2024–2029) at Kongu Engineering College. Focused on web development, AI, application development, and database technologies.',
          },
        ]);
        break;

      case 'skills':
        appendLines([
          echoEntry,
          {
            type: 'output',
            text: `Tracked Skills (${allSkills.length}):\n` + allSkills.map((s) => `• ${s.name} [${s.category}]`).join('\n'),
          },
        ]);
        break;

      case 'projects': {
        const all = [...projects, ...miniProjects];
        appendLines([
          echoEntry,
          {
            type: 'output',
            text:
              `Projects (${all.length}) — tip: run "open <name>" to inspect details:\n` +
              all.map((p, i) => `  ${i + 1}. ${p.title} (${p.category})`).join('\n'),
          },
        ]);
        break;
      }

      case 'open': {
        if (!argStr) {
          appendLines([echoEntry, { type: 'error', text: 'Usage: open <project keyword> (e.g. "open food")' }]);
          break;
        }
        const all = [...projects, ...miniProjects];
        const match = all.find((p) => p.title.toLowerCase().includes(argStr) || p.id.includes(argStr));
        if (match) {
          setSelectedProject(match);
          appendLines([echoEntry, { type: 'success', text: `Opening "${match.title}"...` }]);
        } else {
          appendLines([echoEntry, { type: 'error', text: `No project matching "${argStr}".` }]);
        }
        break;
      }

      case 'education':
        appendLines([
          echoEntry,
          {
            type: 'output',
            text: education.map((e) => `• ${e.degree} — ${e.institution}, ${e.location} (${e.period})`).join('\n'),
          },
        ]);
        break;

      case 'achievements':
        appendLines([
          echoEntry,
          {
            type: 'output',
            text: achievements.map((a) => `🏆 ${a.title} — ${a.event}${a.organization ? ` (${a.organization})` : ''}`).join('\n'),
          },
        ]);
        break;

      case 'contact':
        appendLines([
          echoEntry,
          {
            type: 'output',
            text: [
              'Email:    nitheeshyuvaraj0@gmail.com',
              'GitHub:   https://github.com/nitheeshy24msc-sys',
              'LinkedIn: https://www.linkedin.com/in/nitheesh-msc/',
              'Location: Erode, Tamil Nadu, India',
            ].join('\n'),
          },
        ]);
        break;

      case 'neofetch':
        appendLines([
          echoEntry,
          {
            type: 'output',
            text: [
              '  _   _ __   __   nitheesh@portfolio',
              ' | \\ | |\\ \\ / /   ------------------',
              ' |  \\| | \\ V /    Role:     Student Developer',
              ' | |\\  |  | |     Degree:   M.Sc. Software Systems',
              ' |_| \\_|  |_|     College:  Kongu Engineering College',
              `                  Projects: ${projects.length} Main + ${miniProjects.length} Mini`,
              `                  Awards:   ${achievements.length} Competition Prizes`,
              `                  Theme:    ${themeMode} / ${ACCENT_PRESETS[accentTheme]?.name}`,
            ].join('\n'),
          },
        ]);
        break;

      case 'theme':
        if (argStr === 'dark' || argStr === 'light') {
          setThemeMode(argStr);
          addToast(`Theme set to ${argStr} mode`, 'success');
          appendLines([echoEntry, { type: 'success', text: `Switched theme to ${argStr}.` }]);
        } else {
          appendLines([echoEntry, { type: 'error', text: 'Usage: theme <dark|light>' }]);
        }
        break;

      case 'accent': {
        const keys = Object.keys(ACCENT_PRESETS);
        if (keys.includes(argStr)) {
          setAccentTheme(argStr);
          addToast(`Accent changed to ${ACCENT_PRESETS[argStr].name}`, 'success');
          appendLines([echoEntry, { type: 'success', text: `Accent set to ${ACCENT_PRESETS[argStr].name}.` }]);
        } else {
          appendLines([echoEntry, { type: 'error', text: `Available accents: ${keys.join(', ')}` }]);
        }
        break;
      }

      case 'goto': {
        const valid = ['home', 'about', 'skills', 'education', 'projects', 'mini-projects', 'achievements', 'contact'];
        if (valid.includes(argStr)) {
          scrollToSection(argStr);
          setTerminalOpen(false);
          appendLines([echoEntry, { type: 'success', text: `Navigating to #${argStr}...` }]);
        } else {
          appendLines([echoEntry, { type: 'error', text: `Valid sections: ${valid.join(', ')}` }]);
        }
        break;
      }

      case 'resume':
        setTerminalOpen(false);
        setResumeOpen(true);
        break;

      case 'date':
        appendLines([echoEntry, { type: 'output', text: new Date().toString() }]);
        break;

      case 'clear':
        setHistory([]);
        break;

      default:
        appendLines([
          echoEntry,
          { type: 'error', text: `Command not found: "${cmd}". Type "help" for a list of commands.` },
        ]);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length > 0) {
        const nextIdx = Math.min(cmdPointer + 1, cmdHistory.length - 1);
        setCmdPointer(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (cmdPointer > 0) {
        const nextIdx = cmdPointer - 1;
        setCmdPointer(nextIdx);
        setInput(cmdHistory[nextIdx]);
      } else {
        setCmdPointer(-1);
        setInput('');
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = COMMAND_LIST.find((c) => c.startsWith(val));
      if (match) setInput(match + ' ');
    }
  };

  return (
    <AnimatePresence>
      {terminalOpen && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setTerminalOpen(false)}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            className={`relative z-10 flex flex-col bg-[#0b101b] text-slate-100 border border-slate-700/70 rounded-2xl shadow-2xl overflow-hidden transition-all duration-200 ${
              expanded ? 'w-full max-w-5xl h-[85vh]' : 'w-full max-w-3xl h-[520px]'
            }`}
            onClick={() => inputRef.current?.focus()}
          >
            {/* Title bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#111827] border-b border-slate-800 select-none">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setTerminalOpen(false)}
                    className="w-3 h-3 rounded-full bg-rose-500 hover:bg-rose-400 transition-colors"
                    aria-label="Close"
                  />
                  <button
                    onClick={() => setExpanded((p) => !p)}
                    className="w-3 h-3 rounded-full bg-amber-400 hover:bg-amber-300 transition-colors"
                    aria-label="Toggle size"
                  />
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <div className="flex items-center gap-2 text-xs font-mono text-slate-300">
                  <TerminalIcon size={14} className="text-blue-400" />
                  <span>nitheesh@kec:~/portfolio</span>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setHistory([])}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
                  title="Clear terminal"
                >
                  <Trash2 size={14} />
                </button>
                <button
                  onClick={() => setExpanded((p) => !p)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
                  title={expanded ? 'Restore size' : 'Maximize'}
                >
                  {expanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                </button>
                <button
                  onClick={() => setTerminalOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
                  title="Close terminal"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Quick Command Chips */}
            <div className="flex items-center gap-1.5 px-4 py-2 bg-[#0f1623] border-b border-slate-800/80 overflow-x-auto custom-scrollbar">
              {['help', 'neofetch', 'skills', 'projects', 'achievements', 'contact'].map((quick) => (
                <button
                  key={quick}
                  type="button"
                  onClick={() => runCommand(quick)}
                  className="px-2.5 py-1 text-[11px] font-mono rounded-md bg-slate-800/80 hover:bg-blue-600/30 text-slate-300 hover:text-blue-300 border border-slate-700/60 transition-colors shrink-0"
                >
                  {quick}
                </button>
              ))}
            </div>

            {/* Terminal Body */}
            <div className="flex-1 overflow-y-auto p-4 font-mono text-xs md:text-sm space-y-2.5 custom-scrollbar">
              {history.map((entry, idx) => (
                <div key={idx} className="whitespace-pre-wrap break-words leading-relaxed">
                  {entry.type === 'input' ? (
                    <div className="flex items-center gap-2 text-slate-100">
                      <span className="text-emerald-400 font-semibold">➜</span>
                      <span className="text-blue-400">~</span>
                      <span>{entry.text}</span>
                    </div>
                  ) : entry.type === 'error' ? (
                    <div className="text-rose-400 pl-4">{entry.text}</div>
                  ) : entry.type === 'success' ? (
                    <div className="text-emerald-400 pl-4">{entry.text}</div>
                  ) : entry.type === 'system' ? (
                    <div className="text-cyan-300">{entry.text}</div>
                  ) : (
                    <div className="text-slate-300 pl-4">{entry.text}</div>
                  )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Prompt Input */}
            <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 py-3 bg-[#111827] border-t border-slate-800 font-mono text-xs md:text-sm">
              <span className="text-emerald-400 font-semibold">➜</span>
              <span className="text-blue-400">~</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type a command (try 'neofetch' or 'help')..."
                className="flex-1 bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
                autoComplete="off"
                spellCheck={false}
              />
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
