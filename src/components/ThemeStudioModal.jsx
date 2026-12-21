import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sun, Moon, Palette, MousePointer2, Keyboard, Check } from 'lucide-react';
import { usePortfolio, ACCENT_PRESETS } from '../context/PortfolioContext';

export default function ThemeStudioModal() {
  const {
    themeStudioOpen,
    setThemeStudioOpen,
    themeMode,
    setThemeMode,
    accentTheme,
    setAccentTheme,
    customCursor,
    setCustomCursor,
    addToast,
  } = usePortfolio();

  return (
    <AnimatePresence>
      {themeStudioOpen && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setThemeStudioOpen(false)}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            className="relative z-10 w-full max-w-md bg-surface/95 backdrop-blur-2xl border border-textMain/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-textMain/10">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-xl bg-primary/15 text-primary">
                  <Palette size={18} />
                </div>
                <div>
                  <h2 className="text-base font-bold text-textMain">Appearance Studio</h2>
                  <p className="text-xs text-textDark">Customize mode, accent & shortcuts</p>
                </div>
              </div>
              <button
                onClick={() => setThemeStudioOpen(false)}
                className="p-1.5 rounded-lg text-textMuted hover:text-textMain hover:bg-surfaceLight transition-colors"
                aria-label="Close Appearance Studio"
              >
                <X size={18} />
              </button>
            </div>

            <div className="p-5 space-y-6">
              {/* Light / Dark Mode */}
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-textDark mb-2.5">
                  Color Mode
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => {
                      setThemeMode('light');
                      addToast('Switched to Light mode', 'success');
                    }}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-sm font-medium transition-all ${
                      themeMode === 'light'
                        ? 'bg-primary/15 border-primary text-primary'
                        : 'bg-surfaceLight/50 border-textMain/10 text-textMuted hover:text-textMain'
                    }`}
                  >
                    <Sun size={16} /> Light
                  </button>
                  <button
                    onClick={() => {
                      setThemeMode('dark');
                      addToast('Switched to Dark mode', 'success');
                    }}
                    className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-sm font-medium transition-all ${
                      themeMode === 'dark'
                        ? 'bg-primary/15 border-primary text-primary'
                        : 'bg-surfaceLight/50 border-textMain/10 text-textMuted hover:text-textMain'
                    }`}
                  >
                    <Moon size={16} /> Dark
                  </button>
                </div>
              </div>

              {/* Accent Presets */}
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-textDark mb-2.5">
                  Accent Palette
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {Object.entries(ACCENT_PRESETS).map(([key, preset]) => {
                    const active = accentTheme === key;
                    return (
                      <button
                        key={key}
                        onClick={() => {
                          setAccentTheme(key);
                          addToast(`Accent set to ${preset.name}`, 'success');
                        }}
                        className={`flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-all ${
                          active
                            ? 'border-primary bg-primary/10'
                            : 'border-textMain/10 bg-surfaceLight/30 hover:border-textMain/20'
                        }`}
                        title={preset.name}
                      >
                        <span
                          className="w-7 h-7 rounded-full flex items-center justify-center shadow-sm"
                          style={{ backgroundColor: preset.swatch }}
                        >
                          {active && <Check size={14} className="text-[#ffffff]" />}
                        </span>
                        <span className="text-[10px] font-medium text-textMuted truncate w-full text-center">
                          {preset.name.split(' ')[1] || preset.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Custom Cursor Toggle */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-surfaceLight/40 border border-textMain/10">
                <div className="flex items-center gap-2.5">
                  <MousePointer2 size={17} className="text-primary" />
                  <div>
                    <div className="text-sm font-medium text-textMain">Custom Pointer Effects</div>
                    <div className="text-xs text-textDark">Toggle desktop sparkle & ring cursor</div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setCustomCursor((prev) => !prev);
                    addToast(`Custom cursor ${!customCursor ? 'enabled' : 'disabled'}`, 'info');
                  }}
                  className={`w-11 h-6 rounded-full transition-colors p-0.5 ${
                    customCursor ? 'bg-primary' : 'bg-surfaceLight border border-textMain/20'
                  }`}
                  aria-label="Toggle custom cursor"
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-[#ffffff] shadow transition-transform ${
                      customCursor ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Shortcuts Cheat Sheet */}
              <div className="p-3.5 rounded-xl bg-surfaceLight/30 border border-textMain/10 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-textMain">
                  <Keyboard size={14} className="text-primary" /> Keyboard Shortcuts
                </div>
                <div className="grid grid-cols-2 gap-y-1.5 text-xs text-textMuted">
                  <span>Command Palette</span>
                  <span className="text-right font-mono text-textMain">Ctrl+K / /</span>
                  <span>Developer Terminal</span>
                  <span className="text-right font-mono text-textMain">` (Backtick)</span>
                  <span>Close Modals</span>
                  <span className="text-right font-mono text-textMain">Esc</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
