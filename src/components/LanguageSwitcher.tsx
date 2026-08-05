'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Languages offered in the dropdown. Curated for major Minecraft player regions.
 */
const LANGUAGES: { code: string; name: string; flag: string }[] = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'es', name: 'Español', flag: '🇪🇸' },
  { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'pt-BR', name: 'Português (Brasil)', flag: '🇧🇷' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  { code: 'it', name: 'Italiano', flag: '🇮🇹' },
  { code: 'ru', name: 'Русский', flag: '🇷🇺' },
  { code: 'pl', name: 'Polski', flag: '🇵🇱' },
  { code: 'nl', name: 'Nederlands', flag: '🇳🇱' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'ja', name: '日本語', flag: '🇯🇵' },
  { code: 'ko', name: '한국어', flag: '🇰🇷' },
  { code: 'zh-CN', name: '中文 (简体)', flag: '🇨🇳' },
  { code: 'zh-TW', name: '中文 (繁體)', flag: '🇹🇼' },
  { code: 'vi', name: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'th', name: 'ไทย', flag: '🇹🇭' },
  { code: 'id', name: 'Indonesia', flag: '🇮🇩' },
  { code: 'ms', name: 'Melayu', flag: '🇲🇾' },
  { code: 'fil', name: 'Filipino', flag: '🇵🇭' },
  { code: 'hi', name: 'हिन्दी', flag: '🇮🇳' },
  { code: 'bn', name: 'বাংলা', flag: '🇧🇩' },
  { code: 'ur', name: 'اردو', flag: '🇵🇰' },
  { code: 'fa', name: 'فارسی', flag: '🇮🇷' },
  { code: 'uk', name: 'Українська', flag: '🇺🇦' },
  { code: 'cs', name: 'Čeština', flag: '🇨🇿' },
  { code: 'sv', name: 'Svenska', flag: '🇸🇪' },
  { code: 'da', name: 'Dansk', flag: '🇩🇰' },
  { code: 'fi', name: 'Suomi', flag: '🇫🇮' },
  { code: 'no', name: 'Norsk', flag: '🇳🇴' },
  { code: 'el', name: 'Ελληνικά', flag: '🇬🇷' },
  { code: 'ro', name: 'Română', flag: '🇷🇴' },
  { code: 'hu', name: 'Magyar', flag: '🇭🇺' },
  { code: 'he', name: 'עברית', flag: '🇮🇱' },
];

declare global {
  interface Window {
    google?: any;
    googleTranslateElementInit?: () => void;
  }
}

/**
 * Language switcher using the Google Translate Website Widget.
 * Loads the widget script client-side (not via dangerouslySetInnerHTML which
 * doesn't execute on Cloudflare Workers). Uses a solid background dropdown.
 */
export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('en');
  const [widgetReady, setWidgetReady] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  // Read the current language from the googtrans cookie on mount.
  useEffect(() => {
    const match = document.cookie.match(/googtrans=\/[a-z-]+\/([a-z-]{2,5})/i);
    if (match?.[1]) setCurrent(match[1].toLowerCase());
  }, []);

  // Load the Google Translate script client-side and initialize the widget.
  // This is done in useEffect (not in layout.tsx) because Cloudflare Workers
  // doesn't execute scripts injected via dangerouslySetInnerHTML.
  useEffect(() => {
    // Define the init callback BEFORE loading the script.
    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        try {
          new window.google.translate.TranslateElement(
            {
              pageLanguage: 'en',
              includedLanguages:
                'en,es,pt,pt-BR,fr,de,it,ru,pl,nl,tr,ar,ja,ko,zh-CN,zh-TW,vi,th,id,ms,fil,hi,bn,ur,fa,uk,cs,sv,da,fi,no,el,ro,hu,he',
              layout: 0, // INLINE_LAYOUT_SIMPLE
              autoDisplay: false,
            },
            'google_translate_element',
          );
          setWidgetReady(true);
        } catch {
          // Widget failed to init — non-fatal, cookie approach still works.
        }
      }
    };

    // Check if script already loaded (e.g. after client-side navigation).
    if (document.querySelector('script[src*="translate.google.com"]')) {
      // Already loaded — re-init
      window.googleTranslateElementInit();
      return;
    }

    // Inject the script tag.
    const script = document.createElement('script');
    script.src =
      'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    script.async = true;
    script.onerror = () => {
      // Script failed to load (adblocker, CSP, network, etc.)
      // The site still works fine in English. Show a note in the dropdown.
      setWidgetReady(false);
    };
    document.head.appendChild(script);

    // Timeout: if the widget hasn't initialized in 5 seconds, it's likely blocked
    const timeout = setTimeout(() => {
      if (!widgetReady) setWidgetReady(false);
    }, 5000);
    return () => clearTimeout(timeout);
  }, []);

  // Close on outside click.
  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const switchLanguage = useCallback(
    (code: string) => {
      if (code === 'en') {
        // Clear googtrans cookie completely
        document.cookie = 'googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/';
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${window.location.hostname}`;
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${window.location.hostname.replace(/^www\./, '')}`;
        window.location.reload();
        return;
      }

      // Set the googtrans cookie. Format: /source/target (e.g. /en/es)
      // Must set on multiple domain variations to ensure it sticks.
      const value = `/en/${code}`;
      const host = window.location.hostname;
      const bareHost = host.replace(/^www\./, '');

      // Set on current path/domain
      document.cookie = `googtrans=${value}; path=/; max-age=31536000; SameSite=Lax`;
      // Set on bare domain
      document.cookie = `googtrans=${value}; path=/; max-age=31536000; SameSite=Lax; domain=.${bareHost}`;
      // Set on full host
      document.cookie = `googtrans=${value}; path=/; max-age=31536000; SameSite=Lax; domain=${host}`;

      // Also try to trigger the widget directly if it's loaded (avoids reload flicker)
      if (widgetReady) {
        const select = document.querySelector<HTMLSelectElement>(
          '#google_translate_element select.goog-te-combo',
        );
        if (select) {
          select.value = code;
          select.dispatchEvent(new Event('change'));
          setOpen(false);
          return;
        }
      }

      // Fallback: reload the page — the widget will read the cookie on load
      window.location.reload();
    },
    [widgetReady],
  );

  const currentLang = LANGUAGES.find((l) => l.code === current) ?? LANGUAGES[0];

  return (
    <div className="lang-switcher notranslate" ref={ref} translate="no">
      <button
        type="button"
        className="lang-trigger"
        onClick={() => setOpen((v) => !v)}
        aria-label={`Language: ${currentLang.name}. Click to change.`}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <circle cx="12" cy="12" r="10" />
          <line x1="2" y1="12" x2="22" y2="12" />
          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
        <span className="lang-flag">{currentLang.flag}</span>
        <span className="lang-name">{currentLang.name}</span>
        <svg className="lang-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {open ? (
        <div className="lang-dropdown" role="listbox" aria-label="Select a language">
          <div className="lang-search-hint">Select your language</div>
          <div className="lang-list">
            {LANGUAGES.map((lang) => (
              <button
                key={lang.code}
                type="button"
                className={`lang-option${lang.code === current ? ' active' : ''}`}
                onClick={() => {
                  switchLanguage(lang.code);
                  setOpen(false);
                }}
                role="option"
                aria-selected={lang.code === current}
              >
                <span className="lang-option-flag">{lang.flag}</span>
                <span className="lang-option-name">{lang.name}</span>
                {lang.code === current ? <span className="lang-check">✓</span> : null}
              </button>
            ))}
          </div>
          <div className="lang-footer">
            {widgetReady
              ? 'Powered by Google Translate · Machine translation may contain errors'
              : 'Translation may be blocked by your browser or ad blocker. The site works fine in English.'}
          </div>
        </div>
      ) : null}

      {/* Google Translate widget mount — must be in DOM but visually hidden.
          display:none can prevent the widget from initializing, so use off-screen
          positioning instead. */}
      <div
        id="google_translate_element"
        style={{ position: 'absolute', left: '-9999px', top: '-9999px', opacity: 0 }}
        aria-hidden
      />

      <style jsx>{`
        .lang-switcher {
          position: relative;
          display: inline-block;
        }
        .lang-trigger {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.5rem 0.85rem;
          font-size: 0.8rem;
          font-family: inherit;
          color: var(--text-muted);
          background: rgba(212, 175, 55, 0.04);
          border: 1px solid var(--border);
          border-radius: var(--radius-sm, 8px);
          cursor: pointer;
          transition: var(--transition);
          min-height: 44px;
        }
        .lang-trigger:hover {
          color: var(--imperium-gold);
          border-color: rgba(212, 175, 55, 0.5);
          background: rgba(212, 175, 55, 0.1);
        }
        .lang-flag {
          font-size: 1rem;
          line-height: 1;
        }
        .lang-name {
          white-space: nowrap;
        }
        .lang-chevron {
          transition: transform 0.2s;
          opacity: 0.6;
        }
        .lang-trigger[aria-expanded='true'] .lang-chevron {
          transform: rotate(180deg);
        }
        .lang-dropdown {
          position: absolute;
          bottom: calc(100% + 0.5rem);
          right: 0;
          width: min(280px, calc(100vw - 2rem));
          max-height: 420px;
          display: flex;
          flex-direction: column;
          /* Solid opaque background — NOT var(--bg-card) which can be semi-transparent */
          background: #0a0a0a;
          border: 1px solid rgba(212, 175, 55, 0.3);
          border-radius: var(--radius-md, 10px);
          box-shadow: 0 -8px 32px rgba(0, 0, 0, 0.8);
          z-index: 1000;
          overflow: hidden;
        }
        .lang-search-hint {
          padding: 0.6rem 0.85rem 0.4rem;
          font-size: 0.7rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #8a8578;
          border-bottom: 1px solid rgba(212, 175, 55, 0.15);
          background: #0a0a0a;
        }
        .lang-list {
          flex: 1;
          overflow-y: auto;
          padding: 0.25rem;
          background: #0a0a0a;
        }
        .lang-option {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          width: 100%;
          padding: 0.5rem 0.65rem;
          font-size: 0.82rem;
          font-family: inherit;
          color: #f0ede5;
          background: transparent;
          border: none;
          border-radius: 6px;
          cursor: pointer;
          transition: background 0.15s;
          text-align: left;
        }
        .lang-option:hover {
          background: rgba(212, 175, 55, 0.1);
        }
        .lang-option.active {
          background: rgba(212, 175, 55, 0.15);
          color: #d4af37;
        }
        .lang-option-flag {
          font-size: 1.05rem;
          line-height: 1;
          flex-shrink: 0;
        }
        .lang-option-name {
          flex: 1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .lang-check {
          color: #d4af37;
          font-size: 0.8rem;
          flex-shrink: 0;
        }
        .lang-footer {
          padding: 0.45rem 0.85rem;
          font-size: 0.65rem;
          color: #8a8578;
          text-align: center;
          border-top: 1px solid rgba(212, 175, 55, 0.15);
          line-height: 1.4;
          background: #0a0a0a;
        }
        @media (max-width: 640px) {
          .lang-trigger .lang-name {
            display: none;
          }
          .lang-dropdown {
            right: -0.5rem;
          }
        }
      `}</style>
    </div>
  );
}
